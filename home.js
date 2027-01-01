/* plateby.ca lands on plateby.com. */
if (/(^|\.)plateby\.ca$/i.test(location.hostname)) location.replace("https://plateby.com" + location.pathname + location.search + location.hash);
