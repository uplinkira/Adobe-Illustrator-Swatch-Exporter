// Read the CSV file from desktop
var csvFile = new File(Folder.desktop + "/SwatchValue.csv");
var tempFile = new File(Folder.desktop + "/SwatchValue_temp.csv");
var headers = [];
var data = [];

if (csvFile.exists) {
    csvFile.open('r');
    tempFile.open('w');
    
    // Read headers
    headers = csvFile.readln().split(',');
    tempFile.writeln(headers.join(','));
    
    // Process each line
    while (!csvFile.eof) {
        var line = csvFile.readln();
        if (line === "") {
            // Preserve empty lines
            tempFile.writeln("");
            continue;
        }
        
        var values = line.split(',');
        var hex = values[2]; // HEX is in the third column
        
        // Only process if HEX value exists and is valid
        if (hex && hex.match(/^#[0-9A-Fa-f]{6}$/)) {
            // Convert HEX to RGB
            var rgb = hexToRgb(hex);
            
            // Update RGB values (last three columns)
            values[7] = rgb.r; // RGB (R)
            values[8] = rgb.g; // RGB (G)
            values[9] = rgb.b; // RGB (B)
        }
        
        tempFile.writeln(values.join(','));
    }
    
    csvFile.close();
    tempFile.close();
    
    // Replace original file with updated file
    csvFile.remove();
    tempFile.rename(csvFile.name);
    
    alert("RGB values have been updated based on HEX values!");
} else {
    alert("CSV file not found on desktop!");
}

// Helper function to convert HEX to RGB
function hexToRgb(hex) {
    // Remove # if present
    hex = hex.replace('#', '');
    
    // Convert to RGB values
    var r = parseInt(hex.substring(0, 2), 16);
    var g = parseInt(hex.substring(2, 4), 16);
    var b = parseInt(hex.substring(4, 6), 16);
    
    return {
        r: r,
        g: g,
        b: b
    };
} 