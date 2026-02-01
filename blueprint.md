# Animal Face Test (동물상 테스트)

## Overview

This project is an interactive web application that uses a pre-trained Teachable Machine model to classify whether a person's face resembles a dog or a cat. It leverages TensorFlow.js for in-browser machine learning and provides real-time predictions via webcam input.

## Style and Design

The application's design is guided by the following principles:

*   **Aesthetics:** A modern and clean design focused on functionality and user engagement.
*   **Typography:** Clear and readable fonts for instructions and prediction results.
*   **Interactivity:** A prominent "시작" (Start) button to initiate the webcam and prediction process.
*   **Responsiveness:** The layout adapts to different screen sizes, ensuring a seamless experience on both mobile and desktop devices.
*   **Visual Feedback:** Real-time display of webcam feed and prediction probabilities.

## Features

*   **Teachable Machine Integration:** Utilizes a pre-trained image classification model from Teachable Machine (dog vs. cat).
*   **Webcam Input:** Captures live video feed from the user's webcam for analysis.
*   **Real-time Prediction:** Continuously predicts and displays the probability of a dog-like or cat-like face.
*   **TensorFlow.js:** Leverages the TensorFlow.js library for efficient in-browser machine learning.
*   **Simple UI:** A straightforward user interface for an easy-to-use experience.

## Current Plan

1.  **Modify `index.html`:** Implement the HTML structure for the animal face test, including webcam container, label container, and the start button, along with embedding the Teachable Machine JavaScript code and library links. (Completed)
2.  **Modify `style.css`:** Apply styling to center content, style the webcam and label containers, and the button for an improved user experience. (Completed)
3.  **Update `blueprint.md`:** Document the project's overview, style, features, and the current development plan for the animal face test. (In Progress)
