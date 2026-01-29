switch(true){
    case 10==20 :
        myans= "<h1>green color </h1>"
        break;
    case 90== 90:
        myans="<h1>red color</h1>"
        break;
    case 100 <200:
        myans="blue color"
        break;
    default:
        myans="None of the above"
        break;
}
document.write(myans)
// //////////////////////////////////////////////////////////

let name= prompt("enter your name")

let marks= prompt("enter your marks")

 switch (true) {
    case marks >= 90 && marks <= 100:
      result = "You are the topper";
      break;

    case marks >= 70 && marks < 90:
      result = "Second highest";
      break;

    case marks >= 35 && marks < 70:
      result = "Average";
      break;

    default:
      result = "Fail";
  }

  document.write(result);
