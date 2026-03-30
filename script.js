function startApp() {

    // Play sound
    document.getElementById("clickSound").play();

    // Show loading screen
    document.getElementById("startScreen").style.display = "none";
    document.getElementById("loadingScreen").style.display = "flex";

    // After 2 seconds show app
    setTimeout(() => {
        document.getElementById("loadingScreen").style.display = "none";
        document.getElementById("appScreen").style.display = "flex";
    }, 2000);
}