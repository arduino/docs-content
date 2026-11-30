<FeatureDescription>

The UNO UWB Shield is built around the Truesense DCU150 module, which integrates the NXP® Trimension™ SR150 UWB transceiver and three embedded PCB antennas. The module complies with the IEEE 802.15.4z HRP UWB standard and operates on channels 5 and 9, in the 6.24 to 8.24 GHz range.

The shield plugs into the headers of the Arduino® UNO Q and communicates with it over SPI. An onboard step-down converter and level translator provide the +1.8 VDC supply and signal levels the module requires, so no external components are needed.

</FeatureDescription>

<FeatureList>

<Feature title="Truesense DCU150 UWB Module" image="location">

Based on the NXP® Trimension™ SR150 UWB transceiver, compliant with the IEEE 802.15.4z HRP UWB standard, with a maximum output power (EIRP) of 14.1 dBm on channel 9.

<FeatureWrapper>
  <FeatureLink title="Datasheet" url="https://ultrawideband.truesense.it/wp-content/uploads/2023/08/TRUESENSE-DCU150_Datasheet-DRAFT_V1.7.pdf" download blank/>
</FeatureWrapper>

</Feature>

<Feature title="Embedded PCB Antennas" image="connection">

The module includes three embedded PCB antennas, one for transmission and two for reception, so no external antenna is required.

</Feature>

<Feature title="Ranging and Positioning" image="world-map">

Supports two-way ranging (TWR) with one or more UWB devices, such as the Arduino® Stella, and uplink time-difference-of-arrival (UL-TDoA) to operate as an anchor in real-time location systems (RTLS).

</Feature>

<Feature title="UNO Q Compatibility" image="uno-form-factor">

The shield plugs into the UNO Q's headers. It uses the SPI bus and three control signals (reset, ready, and interrupt) to communicate with the UWB module.

</Feature>

<Feature title="Onboard Level Translation" image="hw-pin">

An 8-bit bidirectional level translator (TXB0108) adapts the UWB module's +1.8 VDC signals to the logic level of the host board, as set by the IOREF pin.

</Feature>

<Feature title="Powered from the Host Board" image="power">

The shield is powered from the UNO headers' 5V pin. An onboard step-down converter (TPS62A01A) generates the UWB module's +1.8 VDC supply.

</Feature>

<Feature title="Nearby Interaction" image="Bluetooth">

Together with the UNO Q's Bluetooth® Low Energy connectivity, the shield can communicate with UWB-enabled smartphones through the Nearby Interaction protocol.

</Feature>

<Feature title="Software Support" image="core">

The `UnoQUWBShield` library provides the API to configure the UWB module and run ranging sessions. It includes example sketches and Arduino App Lab applications.

<FeatureWrapper>
  <FeatureLink title="Go to Library" url="https://github.com/TruesenseUWB/UnoQUWBShield" blank/>
</FeatureWrapper>

</Feature>

</FeatureList>