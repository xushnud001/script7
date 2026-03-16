function showTime(){

    let now = new Date();

    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();

    console.log("Hozirgi vaqt:");
    console.log(hour + ":" + minute + ":" + second);

}

showTime();