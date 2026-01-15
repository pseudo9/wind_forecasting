# German Wind Energy Forecasting

[![Live Website](https://img.shields.io/badge/Live-Website-orange?style=for-the-badge&logo=vercel)](https://dswp-energy.vercel.app)
[![GitLab](https://img.shields.io/badge/GitLab-Repository-blue?style=for-the-badge&logo=gitlab)](https://code.ovgu.de/uvam02in/dswp-energy)

**🌐 Live Website:** [https://dswp-energy.vercel.app](https://dswp-energy.vercel.app)

This project presents a comprehensive analysis and deep learning-based forecasting of wind power generation across Germany's four major transmission system operator (TSO) zones: 50Hertz, Amprion, TenneT, and TransnetBW. The primary objective is to provide accurate day-ahead (24-hour) predictions of wind energy production, a critical task for grid stability, energy trading, and renewable energy integration.

## Project Overview

The project encompasses a full data science workflow, from data acquisition and cleaning to exploratory data analysis (EDA), feature engineering, and the development of a forecasting model.

### Key Features

- **Data Integration:** Combines time-series data on wind power generation from Open Power System Data with high-resolution weather data from ERA5.
- **In-depth EDA:** Explores the relationships between weather patterns and wind energy production, revealing insights into seasonal trends, regional variations, and the impact of wind speed and direction.
- **Advanced Modeling:** Implements a stacked Long Short-Term Memory (LSTM) neural network, a state-of-the-art deep learning architecture for time-series forecasting.
- **TSO-Specific Models:** Trains and evaluates individual models for each of the four German TSOs to capture their unique geographical and meteorological characteristics.

## Data

The analysis is based on a rich dataset spanning from 2015 to 2020, consisting of:

- **Wind Power Data:** Hourly data on actual and forecasted wind power generation, as well as installed capacity for both onshore and offshore wind farms.
- **Weather Data:** Hourly weather data, including wind speed and direction at 100m, temperature at 2m, and surface pressure.

## Methodology

The project follows a structured approach to data analysis and modeling:

1.  **Data Preprocessing:** The raw data is cleaned, merged, and preprocessed to handle missing values and create a unified dataset for analysis.
2.  **Feature Engineering:** New features are created to enhance the predictive power of the model, such as cyclical features for time of day and day of year.
3.  **Exploratory Data Analysis (EDA):** A thorough EDA is conducted to understand the data and uncover key patterns and relationships. This includes analyzing power curves, wind direction distributions, and seasonal trends.
4.  **Modeling:** A stacked LSTM neural network and XGBoost model is trained on the data.
5.  **Evaluation:** The model's performance is rigorously evaluated using a range of metrics, including Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), R-squared (R²), and Mean Error Percentage.

## Results and Insights

The project yields several important findings and a high-performing forecasting model:

- **Excellent Model Performance:** The LSTM model achieves a mean error percentage of **4.81% to 5.83%** across the four TSOs, significantly outperforming the industry standard of 10-15%. The R² scores, consistently above **0.77**, indicate that the model explains a large portion of the variance in wind power generation.
- **Key Predictive Features:** The analysis confirms that wind speed at 100m is the most critical feature for predicting wind power output, followed by wind potential and past generation data.
- **Regional and Seasonal Patterns:** The EDA reveals distinct regional differences in wind power generation, with the northern TSOs (TenneT and 50Hertz) exhibiting the highest capacity and output. It also highlights the strong seasonal pattern of wind generation, with peaks in the winter and troughs in the summer.
