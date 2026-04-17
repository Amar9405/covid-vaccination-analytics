from flask import Flask, render_template, make_response
import pandas as pd
from io import StringIO

app = Flask(__name__)
DATA_PATH = "covid_vaccine_statewise.csv"


def clean_columns(columns):
    names = columns.str.strip()
    names = names.str.replace(r"[^0-9A-Za-z_]+", "_", regex=True)
    names = names.str.replace(r"_+", "_", regex=True)
    return names.str.strip("_")


def load_data():
    df = pd.read_csv(DATA_PATH)
    df.columns = clean_columns(df.columns)
    df["State"] = df["State"].astype(str).str.strip()
    df["Updated_On"] = pd.to_datetime(df["Updated_On"], dayfirst=True, errors="coerce")

    numeric_columns = [col for col in df.columns if col not in ["Updated_On", "State"]]
    df[numeric_columns] = df[numeric_columns].apply(pd.to_numeric, errors="coerce").fillna(0).astype(int)

    return df


def latest_state_data(df):
    # Use the highest cumulative totals per state for robust final values.
    state_df = df[df["State"].str.lower() != "india"].copy()
    numeric_cols = state_df.select_dtypes(include="number").columns.tolist()
    grouped = state_df.groupby("State", as_index=False)[numeric_cols].max()
    return grouped


def build_table_data(latest):
    columns = [
        "State",
        "Total_Doses_Administered",
        "First_Dose_Administered",
        "Second_Dose_Administered",
        "Male_Doses_Administered",
        "Female_Doses_Administered"
    ]
    return latest[columns].sort_values("Total_Doses_Administered", ascending=False)


def state_summary(latest):
    top_states = latest.sort_values("Total_Doses_Administered", ascending=False).head(5)
    low_states = latest.sort_values("Total_Doses_Administered", ascending=True).head(5)
    return top_states.to_dict(orient="records"), low_states.to_dict(orient="records")


def format_gender_data(latest):
    return {
        "Male": int(latest["Male_Doses_Administered"].sum()),
        "Female": int(latest["Female_Doses_Administered"].sum()),
        "Transgender": int(latest["Transgender_Doses_Administered"].sum())
    }


@app.route("/")
def home():
    df = load_data()
    latest = latest_state_data(df)
    table_data = build_table_data(latest)

    top_states, low_states = state_summary(latest)
    top10_first = latest.sort_values("First_Dose_Administered", ascending=False).head(10)
    top10_second = latest.sort_values("Second_Dose_Administered", ascending=False).head(10)

    return render_template(
        "home.html",
        active_page="dashboard",
        total_states=latest.shape[0],
        total_vaccinations=int(latest["Total_Doses_Administered"].sum()),
        total_first=int(latest["First_Dose_Administered"].sum()),
        total_second=int(latest["Second_Dose_Administered"].sum()),
        top_states=top_states,
        low_states=low_states,
        top10_first=top10_first.to_dict(orient="records"),
        top10_second=top10_second.to_dict(orient="records"),
        gender_data=format_gender_data(latest),
        table_rows=table_data.to_dict(orient="records")
    )


@app.route("/description")
def description():
    df = load_data()
    return render_template(
        "description.html",
        active_page="description",
        rows=df.shape[0],
        cols=df.shape[1],
        unique_states=int(df["State"].nunique()),
        columns=df.columns.tolist()
    )


@app.route("/first-dose")
def first_dose():
    df = load_data()
    latest = latest_state_data(df)
    table_data = build_table_data(latest)
    top10_first = latest.sort_values("First_Dose_Administered", ascending=False).head(10)
    top10_second = latest.sort_values("Second_Dose_Administered", ascending=False).head(10)
    gender_data = format_gender_data(latest)

    return render_template(
        "first_dose.html",
        active_page="first_dose",
        page_title="First Dose Vaccination",
        page_description="Compare the latest first dose totals across every state.",
        table_rows=table_data.to_dict(orient="records"),
        page_data=table_data.to_dict(orient="records"),
        chart_data=top10_first.to_dict(orient="records"),
        gender_data=gender_data
    )


@app.route("/second-dose")
def second_dose():
    df = load_data()
    latest = latest_state_data(df)
    table_data = build_table_data(latest)
    top10_first = latest.sort_values("First_Dose_Administered", ascending=False).head(10)
    top10_second = latest.sort_values("Second_Dose_Administered", ascending=False).head(10)
    gender_data = format_gender_data(latest)

    return render_template(
        "second_dose.html",
        active_page="second_dose",
        page_title="Second Dose Vaccination",
        page_description="Compare the latest second dose totals across every state.",
        table_rows=table_data.to_dict(orient="records"),
        page_data=table_data.to_dict(orient="records"),
        chart_data=top10_second.to_dict(orient="records"),
        gender_data=gender_data
    )


@app.route("/male-female")
def male_female():
    df = load_data()
    latest = latest_state_data(df)
    gender_totals = format_gender_data(latest)
    top10_first = latest.sort_values("First_Dose_Administered", ascending=False).head(10)
    top10_second = latest.sort_values("Second_Dose_Administered", ascending=False).head(10)

    return render_template(
        "gender.html",
        active_page="gender",
        gender_totals=gender_totals,
        total_vaccinated=int(latest["Total_Doses_Administered"].sum()),
        chart_data=top10_first.to_dict(orient="records"),
        gender_data=gender_totals
    )


@app.route("/export-csv/<view>")
def export_csv(view):
    df = load_data()
    latest = latest_state_data(df)

    if view == "first-dose":
        dataset = latest[["State", "First_Dose_Administered"]].sort_values("First_Dose_Administered", ascending=False)
    elif view == "second-dose":
        dataset = latest[["State", "Second_Dose_Administered"]].sort_values("Second_Dose_Administered", ascending=False)
    elif view == "gender":
        dataset = latest[["State", "Male_Doses_Administered", "Female_Doses_Administered", "Transgender_Doses_Administered"]]
    else:
        dataset = build_table_data(latest)

    csv_buffer = StringIO()
    dataset.to_csv(csv_buffer, index=False)
    output = make_response(csv_buffer.getvalue())
    output.headers["Content-Disposition"] = f"attachment; filename=covid_{view}_export.csv"
    output.headers["Content-Type"] = "text/csv"
    return output


if __name__ == "__main__":
    app.run(debug=True)
