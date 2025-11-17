
## 🎨 Adobe Illustrator Swatch Exporter

A toolset of Adobe Illustrator scripts for efficient brand swatch data export and management.

---

## 🛠️ Scripts Description / 脚本说明

### 1. `adobeAiSwatchExport.jsx` (For Designers & Developers)

| Role | Function Description |
| :--- | :--- |
| **Designers** | **Exports** all color swatch data from the active Illustrator file. Generates a structured **CSV** file on the desktop (`SwatchValue.csv`). |
| **Developers** | **Extracts** swatch names, groups, and auto-calculates **HEX, CMYK, and RGB** values, maintaining the original group hierarchy for data consumption. |

**Usage Steps (Designers)**
1.  Open your AI file with the swatches.
2.  In Illustrator: **File** > **Scripts** > **Other Script...**
3.  Select and run `adobeAiSwatchExport.jsx`.
4.  Verify the generated `SwatchValue.csv` file on your desktop.

***

### 2. `Hex2RGB.py` (For Developers & Data Management)

| Role | Function Description |
| :--- | :--- |
| **Designers** | Allows **updating RGB values** in the exported CSV based on manually edited HEX values, ensuring color consistency across formats. |
| **Developers** | **Reads** `SwatchValue.csv`. **Calculates and overwrites** RGB values based on the HEX column input. **Preserves** CMYK values and CSV structure. |

**Requirements**
* Python 3.6+
* `pandas` library (`pip install pandas`)

**Usage Steps (Developers)**
1.  **Edit** `SwatchValue.csv` (from Step 1) and modify the **HEX** values as required.
2.  Save the CSV file.
3.  Run the script in the terminal: `python Hex2RGB.py`
4.  Check the updated RGB values in the CSV file.

---

## 🚀 Workflow / 工作流程

1.  **Export:** Run `adobeAiSwatchExport.jsx` in Illustrator to generate the initial `SwatchValue.csv`.
2.  **Edit:** Modify the HEX values directly in the CSV file.
3.  **Update:** Run `Hex2RGB.py` to automatically recalculate and update the corresponding RGB values.
4.  **Verify:** Confirm the accuracy of all color values (HEX, CMYK, RGB) in the final CSV file.

---

## ⚙️ Data Requirements / 数据格式要求

| Component | Requirement |
| :--- | :--- |
| **CSV Structure** | Must preserve all original columns, column names, and empty rows between swatch groups. |
| **HEX Format** | Must start with `#`. Must be 6 characters (e.g., `#FF0000`). Case-insensitive. |

---

## ⚠️ Notes / 注意事项

* **Backup:** Always backup the CSV file before making manual changes.
* **Active AI:** Keep Adobe Illustrator open while running the export script.

---

## 💡 Future Improvements / 待优化项目

* Add RGB to CMYK conversion.
* Support batch processing of multiple AI files.
* Implement color value validation checks.
* Allow custom CSV file save location.
* Develop functionality to import swatch data back into AI.

---

## 💬 Technical Support / 技术支持

For issues or suggestions, please submit an Issue or contact technical support.

