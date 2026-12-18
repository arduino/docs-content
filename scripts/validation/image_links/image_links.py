import os
import re
import sys
import argparse
import urllib.parse
import fnmatch

# Regex for Markdown images: ![alt](link "title")
# Handles one level of nested parentheses in the link (e.g., for file paths like "image_(1).png").
MD_IMAGE_REGEX = re.compile(r'!\[(?P<alt>[^\]]*)\]\((?P<inner>(?:[^)(]|\([^)(]*\))*)\)')

# Regex for HTML images: <img src="link" ...>
HTML_IMAGE_REGEX = re.compile(r'<img\s+[^>]*src=["\'](?P<link>[^"\']+)["\'][^>]*>')

IMAGE_EXTENSIONS = ('.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp')

IGNORE_FILES = ['.lintignore', '.linterignore', '.imagelintignore']
IGNORE_CACHE = {}

ASSET_IGNORE_FILES = ['.assetsignore', '.assetignore', '.keepassets']
ASSET_IGNORE_CACHE = {}

def get_ignore_patterns(dir_path):
    if dir_path in IGNORE_CACHE:
        return IGNORE_CACHE[dir_path]
    
    patterns = []
    for fname in IGNORE_FILES:
        ignore_path = os.path.join(dir_path, fname)
        if os.path.exists(ignore_path):
            with open(ignore_path, 'r', encoding='utf-8') as f:
                for line in f:
                    line = line.strip()
                    if line and not line.startswith('#'):
                        patterns.append(line)
    IGNORE_CACHE[dir_path] = patterns
    return patterns

def is_ignored(path, repo_root):
    abs_path = os.path.abspath(path)
    root_dir_abs = os.path.abspath(repo_root)
    
    test_dir = abs_path if os.path.isdir(abs_path) else os.path.dirname(abs_path)
    while test_dir.startswith(root_dir_abs):
        patterns = get_ignore_patterns(test_dir)
        if patterns:
            rel_path = os.path.relpath(abs_path, test_dir).replace('\\', '/')
            for pattern in patterns:
                clean_p = pattern.strip().replace('\\', '/').rstrip('/')
                if fnmatch.fnmatch(rel_path, clean_p) or fnmatch.fnmatch(rel_path, clean_p + '/*') or fnmatch.fnmatch(rel_path, clean_p + '/**'):
                    return True
                if rel_path == clean_p or rel_path.startswith(clean_p + '/'):
                    return True
                parts = rel_path.split('/')
                for i in range(len(parts)):
                    sub = '/'.join(parts[:i+1])
                    if sub == clean_p or fnmatch.fnmatch(sub, clean_p):
                        return True
        if test_dir == root_dir_abs:
            break
        parent = os.path.dirname(test_dir)
        if parent == test_dir:
            break
        test_dir = parent
    return False

def get_asset_ignore_patterns(dir_path):
    if dir_path in ASSET_IGNORE_CACHE:
        return ASSET_IGNORE_CACHE[dir_path]
    
    patterns = []
    has_marker = False
    for fname in ASSET_IGNORE_FILES:
        ignore_path = os.path.join(dir_path, fname)
        if os.path.exists(ignore_path):
            has_marker = True
            with open(ignore_path, 'r', encoding='utf-8') as f:
                for line in f:
                    line = line.strip()
                    if line and not line.startswith('#'):
                        patterns.append(line)
    # If a marker file (like an empty .keepassets or .assetsignore) exists without patterns, match all in directory
    if has_marker and not patterns:
        patterns.append('*')
        
    ASSET_IGNORE_CACHE[dir_path] = patterns
    return patterns

def is_asset_retained(path, repo_root):
    abs_path = os.path.abspath(path)
    root_dir_abs = os.path.abspath(repo_root)
    
    test_dir = abs_path if os.path.isdir(abs_path) else os.path.dirname(abs_path)
    while test_dir.startswith(root_dir_abs):
        patterns = get_asset_ignore_patterns(test_dir)
        if patterns:
            rel_path = os.path.relpath(abs_path, test_dir).replace('\\', '/')
            for pattern in patterns:
                clean_p = pattern.strip().replace('\\', '/').rstrip('/')
                if fnmatch.fnmatch(rel_path, clean_p) or fnmatch.fnmatch(rel_path, clean_p + '/*') or fnmatch.fnmatch(rel_path, clean_p + '/**'):
                    return True
                if rel_path == clean_p or rel_path.startswith(clean_p + '/'):
                    return True
                parts = rel_path.split('/')
                for i in range(len(parts)):
                    sub = '/'.join(parts[:i+1])
                    if sub == clean_p or fnmatch.fnmatch(sub, clean_p):
                        return True
        if test_dir == root_dir_abs:
            break
        parent = os.path.dirname(test_dir)
        if parent == test_dir:
            break
        test_dir = parent
    return False

def find_images_in_file(file_path):
    """
    Extracts all image links (both Markdown and HTML) from a given file.
    
    Args:
        file_path (str): The path to the Markdown file.
        
    Returns:
        list: A list of image link strings extracted from the file.
    """
    images = []
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
            
            # Strip code blocks and inline code so code mentions are not treated as active images
            clean_content = re.sub(r'```.*?```', '', content, flags=re.DOTALL)
            clean_content = re.sub(r'`[^`\n]+`', '', clean_content)

            # Find Markdown images
            for match in MD_IMAGE_REGEX.finditer(clean_content):
                inner = match.group('inner').strip()
                # Separate the link from any optional title wrapped in quotes
                link_match = re.match(r'^(.*?)(?:\s+["\'].*["\'])?$', inner)
                if link_match:
                    images.append(link_match.group(1).strip())
                    
            # Find HTML images
            for match in HTML_IMAGE_REGEX.finditer(clean_content):
                images.append(match.group('link').strip())
                
    except Exception as e:
        print(f"Error reading {file_path}: {e}")
    return images

def is_remote(link):
    """
    Checks if an image link is a remote URL or non-file URI.
    """
    return link.startswith(('http://', 'https://', 'mailto:', '//', 'data:'))

def find_content_dir(path):
    current_dir = os.path.abspath(path)
    test_dir = current_dir if os.path.isdir(current_dir) else os.path.dirname(current_dir)
    while test_dir:
        if os.path.isdir(os.path.join(test_dir, 'content')):
            return os.path.join(test_dir, 'content')
        if os.path.basename(test_dir) == 'content':
            return test_dir
        parent = os.path.dirname(test_dir)
        if parent == test_dir:
            break
        test_dir = parent
    return None

def validate_missing(root_path, repo_root, content_dir=None):
    """
    Scans Markdown files and checks if the local images they reference exist.
    Populates referenced_images from all Markdown files (including ignored files)
    so active assets are not falsely flagged as unlinked orphans.
    Only reports missing images for non-ignored files within root_path.
    
    Args:
        root_path (str): The root directory or file to validate for missing images.
        repo_root (str): The repository root containing ignore files.
        content_dir (str, optional): The content directory root for discovering all references.
        
    Returns:
        tuple: (missing_images dict, referenced_images set)
            - missing_images: A dictionary mapping file paths to a list of broken image links.
            - referenced_images: A set of absolute paths to all referenced images.
    """
    missing_images = {}
    referenced_images = set()
    
    root_path_abs = os.path.abspath(root_path)
    if content_dir is None:
        content_dir = find_content_dir(root_path_abs)
        
    scan_dir = content_dir if content_dir else (root_path_abs if os.path.isdir(root_path_abs) else os.path.dirname(root_path_abs))
    
    for root, _, files in os.walk(scan_dir):
        for file in files:
            if file.endswith('.md'):
                file_path = os.path.normpath(os.path.join(root, file))
                images = find_images_in_file(file_path)
                
                # Check if this file is within the requested root_path target
                if os.path.isfile(root_path_abs):
                    is_target = (file_path == root_path_abs)
                else:
                    is_target = (file_path == root_path_abs or file_path.startswith(root_path_abs + os.sep))
                
                file_ignored = None
                
                for img in images:
                    if is_remote(img):
                        continue
                    
                    # Clean up queries/anchors and decode URL encoding (like %20 to spaces)
                    img_path_clean = urllib.parse.unquote(img.split('#')[0].split('?')[0])
                    if not img_path_clean:
                        continue
                    
                    # Resolve path relative to the specific markdown file
                    if img_path_clean.startswith('/'):
                        base_for_abs = content_dir if content_dir else scan_dir
                        full_img_path = os.path.normpath(os.path.join(base_for_abs, img_path_clean.lstrip('/')))
                    else:
                        full_img_path = os.path.normpath(os.path.join(root, img_path_clean))
                    
                    referenced_images.add(full_img_path)
                    
                    if is_target and not os.path.exists(full_img_path):
                        if file_ignored is None:
                            file_ignored = is_ignored(file_path, repo_root)
                        if not file_ignored:
                            if file_path not in missing_images:
                                missing_images[file_path] = []
                            missing_images[file_path].append(img)
                        
    return missing_images, referenced_images

def get_all_assets(root_path, repo_root):
    """
    Collects absolute paths for all image files located within any directory named 'assets'.
    Files matching general ignores or asset retention ignores (.assetsignore / .keepassets)
    are excluded from unlinked orphan detection.
    
    Args:
        root_path (str): The root directory to scan.
        repo_root (str): The repository root containing .linterignore.
        
    Returns:
        set: A set of absolute paths to all found asset files.
    """
    assets = set()
    for root, _, files in os.walk(root_path):
        if is_ignored(root, repo_root) or is_asset_retained(root, repo_root):
            continue
        # Restrict the search to directories explicitly named 'assets'
        if 'assets' in root.split(os.sep):
            for file in files:
                if file.lower().endswith(IMAGE_EXTENSIONS):
                    asset_path = os.path.normpath(os.path.join(root, file))
                    if not is_ignored(asset_path, repo_root) and not is_asset_retained(asset_path, repo_root):
                        assets.add(asset_path)
    return assets

def main(argv=None):
    parser = argparse.ArgumentParser(description="Validate and manage local image links in Markdown files.")
    subparsers = parser.add_subparsers(dest="command", required=True)
    
    subparsers.add_parser("validate", help="Run both missing link and unlinked asset checks.")
    subparsers.add_parser("validate-missing", help="Check for broken image links referenced in Markdown files.")
    subparsers.add_parser("validate-unlinked", help="Check for orphaned images in 'assets' folders that are not referenced anywhere.")
    subparsers.add_parser("remove-unlinked", help="Delete orphaned images from 'assets' folders.")
    
    parser.add_argument("path", help="Path to the content directory to process (e.g., content/software/app-lab)")
    
    args = parser.parse_args(argv)
    root_path = os.path.abspath(args.path)
    
    if not os.path.exists(root_path):
        print(f"Error: Path '{args.path}' does not exist.")
        sys.exit(1)
        
    current_dir = root_path
    content_dir = find_content_dir(current_dir)
    repo_root = os.path.dirname(content_dir) if content_dir and os.path.basename(content_dir) == 'content' else (content_dir or current_dir)

    has_errors = False

    if args.command == "validate":
        missing, referenced = validate_missing(root_path, repo_root, content_dir=content_dir)
        assets = get_all_assets(root_path, repo_root)
        unlinked = assets - referenced
        
        if missing:
            total_missing = sum(len(imgs) for imgs in missing.values())
            print(f"{total_missing} missing images found:")
            for file, imgs in missing.items():
                print(f"\n{os.path.relpath(file, root_path)}:")
                for img in imgs:
                    print(f"  - {img}")
            has_errors = True
        
        if unlinked:
            print(f"\n{len(unlinked)} unlinked images found in assets folders:")
            for img in sorted(list(unlinked)):
                print(f"  - {os.path.relpath(img, root_path)}")
            has_errors = True
            
        if not has_errors:
            print("Validation successful: No missing or unlinked images found.")

    elif args.command == "validate-missing":
        missing, _ = validate_missing(root_path, repo_root, content_dir=content_dir)
        if missing:
            total_missing = sum(len(imgs) for imgs in missing.values())
            print(f"{total_missing} missing images found:")
            for file, imgs in missing.items():
                print(f"\n{os.path.relpath(file, root_path)}:")
                for img in imgs:
                    print(f"  - {img}")
            has_errors = True
        else:
            print("No missing images found.")
            
    elif args.command == "validate-unlinked":
        _, referenced = validate_missing(root_path, repo_root, content_dir=content_dir)
        assets = get_all_assets(root_path, repo_root)
        unlinked = assets - referenced
        
        if unlinked:
            print(f"\n{len(unlinked)} unlinked images found in assets folders:")
            for img in sorted(list(unlinked)):
                print(f"  - {os.path.relpath(img, root_path)}")
            has_errors = True
        else:
            print("No unlinked images found in assets folders.")
            
    elif args.command == "remove-unlinked":
        _, referenced = validate_missing(root_path, repo_root, content_dir=content_dir)
        assets = get_all_assets(root_path, repo_root)
        unlinked = assets - referenced
        
        if unlinked:
            print(f"Removing {len(unlinked)} unlinked images...")
            ledger_path = os.path.join(repo_root, 'scripts', 'playwright', 'capture-ledger.json')
            ledger = None
            if os.path.exists(ledger_path):
                try:
                    import json
                    with open(ledger_path, 'r', encoding='utf-8') as lf:
                        ledger = json.load(lf)
                except Exception:
                    ledger = None
            ledger_changed = False
            for img in unlinked:
                try:
                    os.remove(img)
                    print(f"  Deleted: {os.path.relpath(img, root_path)}")
                    if isinstance(ledger, dict):
                        rel_repo = os.path.relpath(img, repo_root).replace('\\', '/')
                        if rel_repo in ledger:
                            del ledger[rel_repo]
                            ledger_changed = True
                except Exception as e:
                    print(f"  Error deleting {img}: {e}")
                    has_errors = True
            if ledger_changed and isinstance(ledger, dict):
                import json
                meta_keys = sorted(k for k in ledger if k.startswith('_'))
                img_keys = sorted(k for k in ledger if not k.startswith('_'))
                ordered = {k: ledger[k] for k in meta_keys + img_keys}
                with open(ledger_path, 'w', encoding='utf-8') as lf:
                    json.dump(ordered, lf, indent=2)
                    lf.write('\n')
        else:
            print("No unlinked images to remove.")

    if has_errors:
        sys.exit(1)

if __name__ == "__main__":
    main()
