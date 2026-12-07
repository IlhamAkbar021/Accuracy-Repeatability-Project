# Accuracy & Repeatability Coordinate Analysis Suite

Browser-based tool for detecting laser points in coordinate-paper images and measuring device accuracy and repeatability. It also supports plotting Aruco/AprilTag coordinate data.

## Live application

[Open the deployed web application](https://accuracy-and-repetability-tools.netlify.app/)
<img width="1921" height="956" alt="image" src="https://github.com/user-attachments/assets/01e16200-bafd-4ba9-88ca-7c754eeee1b2" />


## Features

- Automatic laser-point detection from JPG images
- Camera and planar/grid calibration
- Manual review and correction of detected coordinates
- Accuracy and repeatability calculations with configurable tolerance
- Aruco/AprilTag CSV or TXT plotting
- Excel import for rows containing `jpg,x1,y1,x2,y2`
- PNG chart export and ZIP session save/restore
- English and Chinese interface
- Optional Netlify Blobs storage for shared calibration data

## Project structure

```text
index.html                         Web interface
app.js                             Detection, calibration, analysis, and export logic
style.css                          Application styles
camera_calibration.json            Camera calibration model
calibration.json                   Planar/grid calibration fallback
mobilenet_v3_small.onnx*           Optional ONNX detection model files
netlify/functions/calibration.mjs  Netlify calibration API
netlify.toml                       Netlify build configuration
```

## Run locally

The application is static, but it should be served through HTTP because browser modules, model files, and calibration files may not work correctly from `file://`.

Using Python:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser.

Alternatively, use any static web server. There is no frontend build step. The `package.json` dependency is used by the Netlify function, not by the browser application itself.

## Laser-point workflow

1. Select **Laser Point Coordinate Recognition**.
2. Upload the JPG test images.
3. Upload a calibration reference image and mark the reference points when prompted.
4. Run automatic detection.
5. Review each image and manually correct P1/P2 or the coordinate frame when necessary.
6. Open the output page to review accuracy, repeatability, and pass/fail results.
7. Export the chart or save the complete session as a ZIP file.

Camera calibration is loaded from `camera_calibration.json`. The active planar calibration is loaded from Netlify when deployed, or from the local `calibration.json` fallback when Netlify storage is unavailable.

## Aruco/AprilTag data

Choose **Aruco / AprilTag Data Plotting**, then paste data or import a `.csv`/`.txt` file. The input should contain at least these columns:

```csv
Distance(cm),X,Y,Heading
10,1.2,0.4,0
20,1.8,0.7,1.5
```

For the Excel-to-chart import, use the five-column format:

```csv
jpg,x1,y1,x2,y2
image-01.jpg,1.2,0.4,1.8,0.7
```

## Deploy to Netlify

The repository is configured with:

- Publish directory: `.`
- Functions directory: `netlify/functions`
- Function bundler: `esbuild`

Deploy the repository as a Netlify site. To allow the application to save calibration data online, create a Netlify environment variable named `CALIBRATION_WRITE_TOKEN`. The value entered in the application when saving calibration must match this variable.

The calibration function supports:

- `GET /.netlify/functions/calibration` — read the shared calibration
- `PUT /.netlify/functions/calibration` — save calibration with the `x-calibration-token` header

Keep `CALIBRATION_WRITE_TOKEN` private and never commit it to the repository.

## External browser dependencies

The page currently loads ONNX Runtime Web, OpenCV.js, SheetJS, and JSZip from public CDNs. Internet access is therefore required unless these libraries are vendored locally and the script URLs are changed.

## Notes

- Calibration files and model files are part of the project data and may be relatively large.
- Test images should be captured with the coordinate sheet visible and sufficiently clear for detection.
- If a result has low confidence or missing coordinates, correct it on the review page before exporting the final report.
