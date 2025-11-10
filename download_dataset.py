import kagglehub
import shutil
import os

# Download latest version
path = kagglehub.dataset_download("pavansubhasht/ibm-hr-analytics-attrition-dataset")

print("Path to dataset files:", path)

# Find the CSV file in the downloaded path
csv_file = os.path.join(path, "WA_Fn-UseC_-HR-Employee-Attrition.csv")

# Copy to public directory
public_dir = "public"
if not os.path.exists(public_dir):
    os.makedirs(public_dir)

shutil.copy(csv_file, os.path.join(public_dir, "WA_Fn-UseC_-HR-Employee-Attrition.csv"))

print("Dataset copied to public directory.")
