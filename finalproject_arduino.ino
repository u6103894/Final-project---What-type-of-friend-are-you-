#include "SimpleWebSerial.h"

SimpleWebSerial SerialWebLibrary;
// Array storing the pins where buttons are connected
const int buttonPins[4] = {2, 4, 9, 6};

// Array storing the pins where LEDs are connected
const int ledPins[4] = {3, 5, 10, 7};
bool lastStatus[4]={1,1,1,1};
void setup() {
  // initialize serial communications at 9600 bps:
  Serial.begin(9600);
  // Loop through each button and LED
  for (int i = 0; i < 4; i++) {

    // Set button pins as INPUT with internal pull-up resistor
    // This means the button reads HIGH normally and LOW when pressed
    pinMode(buttonPins[i], INPUT_PULLUP);

    // Set LED pins as OUTPUT
    pinMode(ledPins[i], OUTPUT);
  }
    Serial.println("Prueba botones + LEDs");
}



void loop() {
  for (int i = 0; i < 4; i++) {
    probar(buttonPins[i], ledPins[i], i);
  }
  /*probar(5, 12,3);*/
  delay(30);
}

void probar(int pinBoton, int pinLed,int i) {
  int estatActual= digitalRead(pinBoton);
  if ( estatActual== 0 && lastStatus[i]==1) { // pulsado
  Serial.print("boto ");
  Serial.print(i);
  Serial.print(" - ");
  Serial.println(digitalRead(pinBoton));
    digitalWrite(pinLed, HIGH);
    SerialWebLibrary.send("opcio", i);
    Serial.println("LOW");
    delay(500);
  } else {
    digitalWrite(pinLed, LOW);
   // Serial.println("HIGH");
  }
  
  lastStatus[i]= estatActual;
}