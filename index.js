{
    //Codecademy Typescript tutorial
    console.log('Hello, world! 🙌');
    //realAge variable is a number type
    var aged = true;
    var realAge = 0;
    if (aged) {
        realAge = 4;
    }
    var dogAge = realAge * 7;
    console.log("".concat(dogAge, " years"));
    //
    var firstName = 'muriel!';
    console.log(firstName.toUpperCase());
    console.log(firstName.length);
    //
    var guess = void 0;
    guess = 'blue';
    guess = 5;
    //
    var phoneNumber = void 0;
    if (Math.random() > 0.5) {
        phoneNumber = '+61770102062';
    }
    else {
        phoneNumber = '7167762323';
    }
    // Playing around
    var now = Date();
    console.log(now);
    var colors = ["Yellow", "red", "green", "blue"];
    console.log(colors);
    console.log(colors[1]);
    console.log(colors.length);
    var car = {};
    car.color = "red";
    car.brakes = "yes";
    car.wheels = 4;
    car.model = 2025;
    console.log(car);
    delete car.brakes;
    console.log(car);
}
