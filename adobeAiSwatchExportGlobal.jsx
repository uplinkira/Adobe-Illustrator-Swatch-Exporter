// Get the active document
if (app.documents.length > 0) {
    var doc = app.activeDocument;
    var swatchGroups = doc.swatchGroups;
    var spots = doc.spots;
    
    // Create output file
    var outputFile = new File(Folder.desktop + "/GlobalSwatchValue.csv");
    outputFile.open('w');
    
    // Create debug file
    var debugFile = new File(Folder.desktop + "/ColorDebug.txt");
    debugFile.open('w');
    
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
            
            // Debug information
            debugFile.writeln("\nSwatch Name: " + swatch.name);
            debugFile.writeln("Color Type: " + colorType);
            
            // Get color values
            var cmykValues = [0, 0, 0, 0];
            var rgbValues = [0, 0, 0];
            
            if (colorType === 'CMYKColor') {
                // Get CMYK values directly
                cmykValues = [
                    Math.round(color.cyan),
                    Math.round(color.magenta),
                    Math.round(color.yellow),
                    Math.round(color.black)
                ];
                
                // Convert to RGB using app.convertSampleColor
                var cmykColor = new CMYKColor();
                cmykColor.cyan = color.cyan;
                cmykColor.magenta = color.magenta;
                cmykColor.yellow = color.yellow;
                cmykColor.black = color.black;
                
                // Create a temporary path to get the RGB values
                var tempPath = doc.pathItems.add();
                tempPath.filled = true;
                tempPath.fillColor = cmykColor;
                
                // Get the displayed RGB color
                var displayedColor = tempPath.fillColor;
                if (displayedColor.typename === 'RGBColor') {
                    rgbValues = [
                        Math.round(displayedColor.red),
                        Math.round(displayedColor.green),
                        Math.round(displayedColor.blue)
                    ];
                }
                
                tempPath.remove();
            }
            
            // Debug color values
            debugFile.writeln("CMYK Values: C=" + cmykValues[0] + " M=" + cmykValues[1] + " Y=" + cmykValues[2] + " K=" + cmykValues[3]);
            debugFile.writeln("RGB Values: R=" + rgbValues[0] + " G=" + rgbValues[1] + " B=" + rgbValues[2]);
            debugFile.writeln("-------------------");
            
            var csvLine = [];
            
            // Add group name and swatch name
            csvLine.push(group.name);
            csvLine.push(swatch.name);
            
            // Add HEX
            csvLine.push(rgbToHex(rgbValues[0], rgbValues[1], rgbValues[2]));
            
            // Add CMYK values
            csvLine.push(cmykValues[0]);
            csvLine.push(cmykValues[1]);
            csvLine.push(cmykValues[2]);
            csvLine.push(cmykValues[3]);
            
            // Add RGB values
            csvLine.push(rgbValues[0]);
            csvLine.push(rgbValues[1]);
            csvLine.push(rgbValues[2]);
            
            // Write line to CSV
            outputFile.writeln(csvLine.join(','));
        }
    }
    
    outputFile.close();
    debugFile.close();
    alert("Swatch data has been exported to: " + outputFile.fsName + "\nDebug info: " + debugFile.fsName);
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
