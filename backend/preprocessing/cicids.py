import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder


def process_cicids_csv(path: str):
    df = pd.read_csv(path)
    df = df.replace([np.inf, -np.inf], np.nan)
    df = df.dropna(axis=0, how="any")
    label_column = next((column for column in df.columns if column.strip().lower() in ["label", "class", "class_label", "attack", "attack_type"]), None)

    preview = df.head(10).to_dict(orient="records")
    summary = {
        "columns": df.columns.tolist(),
        "shape": df.shape,
        "missing_values": df.isna().sum().to_dict(),
        "dtypes": df.dtypes.astype(str).to_dict(),
        "label_distribution": df[label_column].value_counts().to_dict() if label_column else {}
    }
    return preview, summary


def preprocess_cicids_for_prediction(df: pd.DataFrame):
    df = df.select_dtypes(include=[np.number])
    if "Label" in df.columns:
        df = df.drop(columns=["Label"])
    return df.fillna(0)


def load_cicids_dataset(path: str):
    df = pd.read_csv(path)
    df = df.replace([np.inf, -np.inf], np.nan)
    df = df.dropna(axis=0, how="any")

    X = df.select_dtypes(include=[np.number]).drop(columns=["Label"], errors="ignore")
    y = df["Label"] if "Label" in df.columns else None
    if y is not None:
        encoder = LabelEncoder()
        y = encoder.fit_transform(y)
    return X, y
