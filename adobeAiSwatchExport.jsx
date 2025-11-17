// Get the active document
if (app.documents.length > 0) {
    var doc = app.activeDocument;
    var swatchGroups = doc.swatchGroups;
    
    // Create output file
    var outputFile = new File(Folder.desktop + "/SwatchValue.csv");
    outputFile.open('w');
    
    // Write CSV header with reordered columns
    outputFile.writeln("Group Name,Color Name,HEX,CMYK (C),CMYK (M),CMYK (Y),CMYK (K),RGB (R),RGB (G),RGB (B)");
    
    // Process each swatch group
    for (var i = 0; i < swatchGroups.length; i++) {
        var group = swatchGroups[i];
        
        // Skip default group if it's empty
        if (group.name === "[Default]" && group.getAllSwatches().length === 0) {
            continue;
        }
        
        // Add a blank line between groups (except for the first group)
        if (i > 0) {
            outputFile.writeln("");
        }
        
        // Process swatches in current group
        var groupSwatches = group.getAllSwatches();
        for (var j = 0; j < groupSwatches.length; j++) {
            var swatch = groupSwatches[j];
            
            // Skip registration and none swatches
            if (swatch.name === '[Registration]' || swatch.name === '[None]') {
                continue;
            }
            
            var color = swatch.color;
            var colorType = color.typename;
            var csvLine = [];
            
            // Add group name and swatch name
            csvLine.push(group.name);
            csvLine.push(swatch.name);
            
            // Process color values based on type
            if (colorType === 'RGBColor') {
                // Add HEX first
                csvLine.push(rgbToHex(color.red, color.green, color.blue));
                
                // Add N/A for CMYK
                csvLine.push("N/A", "N/A", "N/A", "N/A");
                
                // Add RGB values
                csvLine.push(Math.round(color.red));
                csvLine.push(Math.round(color.green));
                csvLine.push(Math.round(color.blue));
                
            } else if (colorType === 'CMYKColor') {
                // Convert CMYK to RGB for HEX
                var rgb = cmykToRgb(color.cyan, color.magenta, color.yellow, color.black);
                
                // Add HEX value first
                csvLine.push(rgbToHex(rgb.r, rgb.g, rgb.b));
                
                // Add CMYK values
                csvLine.push(Math.round(color.cyan));
                csvLine.push(Math.round(color.magenta));
                csvLine.push(Math.round(color.yellow));
                csvLine.push(Math.round(color.black));
                
                // Add RGB values
                csvLine.push(Math.round(rgb.r));
                csvLine.push(Math.round(rgb.g));
                csvLine.push(Math.round(rgb.b));
            }
            
            // Write line to CSV
            outputFile.writeln(csvLine.join(','));
        }
    }
    
    outputFile.close();
    alert("Swatch data has been exported to: " + outputFile.fsName);
} else {
    alert("Please open a document first!");
}

// Helper function to convert RGB to HEX
function rgbToHex(r, g, b) {
    var hexR = pad(Math.round(r).toString(16));
    var hexG = pad(Math.round(g).toString(16));
    var hexB = pad(Math.round(b).toString(16));
    return '#' + hexR + hexG + hexB;
}

// Helper function to pad hex values
function pad(hex) {
    return hex.length === 1 ? '0' + hex : hex;
}

// Helper function to convert CMYK to RGB
function cmykToRgb(c, m, y, k) {
    c = c / 100;
    m = m / 100;
    y = y / 100;
    k = k / 100;
    
    var r = 1 - Math.min(1, c * (1 - k) + k);
    var g = 1 - Math.min(1, m * (1 - k) + k);
    var b = 1 - Math.min(1, y * (1 - k) + k);
    
    return {
        r: Math.round(r * 255),
        g: Math.round(g * 255),
        b: Math.round(b * 255)
    };
}
