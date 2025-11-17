import pandas as pd
import os

# 可以在这里修改文件名
FILE_NAME = "SwatchValue.csv"
# 固定的桌面路径
DESKTOP_PATH = "D:\\Desktop"

def hex_to_rgb(hex_color):
    """Convert hex color to RGB values."""
    hex_color = hex_color.lstrip('#')
    return tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))

def main():
    try:
        # 构建完整文件路径
        csv_path = os.path.join(DESKTOP_PATH, FILE_NAME)
        print(f"正在读取：{csv_path}")
        
        # 检查文件是否存在
        if not os.path.exists(csv_path):
            print(f"错误：文件不存在 - {csv_path}")
            return
            
        # 读取 CSV 文件
        df = pd.read_csv(csv_path)
        print(f"成功读取文件！")
        
        # 处理每一行
        updated_count = 0
        for idx, row in df.iterrows():
            hex_value = str(row['HEX']).strip()
            # 跳过空行和无效的 HEX 值
            if pd.isna(hex_value) or not hex_value.startswith('#'):
                continue
                
            try:
                r, g, b = hex_to_rgb(hex_value)
                df.at[idx, 'RGB (R)'] = r
                df.at[idx, 'RGB (G)'] = g
                df.at[idx, 'RGB (B)'] = b
                updated_count += 1
            except:
                print(f"跳过无效的 HEX 值: {hex_value}")
        
        # 保存回 CSV
        df.to_csv(csv_path, index=False)
        print(f"RGB 值已更新完成！共更新 {updated_count} 个颜色。")
        
    except Exception as e:
        print(f"错误：{str(e)}")

if __name__ == "__main__":
    main()
    input("按回车键退出...") 