import os
import pandas as pd
from drain3 import TemplateMiner


MINER_PATH = os.path.join(os.path.dirname(__file__), "..", "..", "datasets", "drain3_state")


def parse_hdfs_logs(path: str):
    miner = TemplateMiner()
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        lines = [line.strip() for line in f if line.strip()]

    for line in lines:
        miner.add_log_message(line)

    templates = [template.get_event_template() for template in miner.get_templates()]
    event_counts = {template.get_event_template(): template.get_occurrence_count() for template in miner.get_templates()}

    logs = []
    for template in miner.get_templates():
        logs.append({
            "template": template.get_event_template(),
            "event_count": template.get_occurrence_count()
        })
    return logs, templates, event_counts


def preprocess_hdfs_for_prediction(path: str):
    miner = TemplateMiner()
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        lines = [line.strip() for line in f if line.strip()]

    for line in lines:
        miner.add_log_message(line)

    logs = []
    features = []
    for template in miner.get_templates():
        count = template.get_occurrence_count()
        logs.append({"template": template.get_event_template(), "event_count": count})
        features.append([count])

    df_features = pd.DataFrame(features, columns=["event_count"])
    return logs, df_features
