"use strict";
/*ClassRoom Activity 1 :
---------------------

Parent file
Create class Browser
Create 2 methods browserType(),browserVersion()

1st Child file
Create class Chrome
Create 1 method launchBrowser
Create object for Chrome

2nd Child file
Create class Edge
Create 1 method launchBrowser
Create object for Edge*/
//Parent Class
class Browser {
    browserType() {
        console.log("Browser Type: Web Browser");
    }
    browserVersion() {
        console.log("Browser Version: 120");
    }
}
// Child Class 1
class Chrome extends Browser {
    launchBrowser() {
        console.log("Chrome Browser Launched");
    }
}
// Child Class 2
class Edge extends Browser {
    launchBrowser() {
        console.log("Edge Browser Launched");
    }
}
// Chrome Object
const obj1 = new Chrome();
obj1.browserType();
obj1.browserVersion();
obj1.launchBrowser();
// Edge Object
const obj2 = new Edge();
obj2.browserType();
obj2.browserVersion();
obj2.launchBrowser();
