class Animal {
  constructor(petName= "No Name", petType= "", petsSpeach = "Hoop Hoop") {
    this.petName = petName;
    this.petType = petType;
    this.petsSpeach = petsSpeach;
  }

  talk() {
    console.log(this.petsSpeach+', I am a ' + this.petType +' my name is', this.petName);
}
 }

// create a sub class
class Monkey extends Animal {
  constructor(petName = "SuperMonkey") {
    super(petName, 'Monkey', 'hoop hoop');
  }
  hoop() {
  console.log(this.petsSpeach);
}
  }
class Elephant extends Animal {
  constructor(petName = "") {
    super(petName, 'elephant', "trump trump");
  }
  
trumping() {
    console.log(this.petsSpeach);
  }
  
  doTricks() {
    // do something
  }
}