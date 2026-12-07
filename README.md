# Accuracy & Repeatability Analysis Tool

A web-based tool for evaluating the accuracy and repeatability of laser positioning systems from captured images and coordinate data.

## Live Demo

[Open the application](https://accuracy-and-repetability-tools.netlify.app/)

## What it does

- Detects laser points from uploaded images
- Uses reference points to establish a coordinate system
- Supports camera and image calibration
- Allows results to be reviewed and adjusted manually
- Calculates accuracy and repeatability measurements
- Creates charts and exports analysis results
- Supports Aruco and AprilTag coordinate data
- Provides English and Chinese interfaces

## Getting Started

### Use the online version

Open the [live application](https://accuracy-and-repetability-tools.netlify.app/) in a modern web browser.
<img width="1923" height="968" alt="image" src="https://github.com/user-attachments/assets/7f1b940b-7882-43d0-a95f-7bcdf92bc462" />


### Run locally

Clone the repository and start a local web server from the project folder:

```bash
git clone https://github.com/IlhamAkbar021/Accuracy-Repeatability-PP-team.git
cd Accuracy-Repeatability-PP-team
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Basic Workflow

1. Upload the test images or coordinate data.
2. Set or load the required calibration reference.
3. Run the analysis.
4. Review and correct detected points if needed.
5. View the accuracy and repeatability results.
6. Export the chart or analysis data.

## Input Data

The image workflow uses JPG images containing the test target and laser points.

For coordinate-data analysis, provide data containing position values such as distance, X, Y, and heading. The application also supports importing coordinate tables with laser point columns such as `x1`, `y1`, `x2`, and `y2`.

## Requirements

- A modern web browser
- JavaScript enabled
- Internet access when using the deployed version
- Clear test images with visible reference points for reliable detection

## Project Structure

```text
index.html       Application interface
app.js           Analysis and interaction logic
style.css        Application styling
netlify/         Deployment functions
calibration.json Calibration data
```

## License

No license has been specified yet. Contact the repository owner before redistributing or using this project commercially.
