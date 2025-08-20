package com.reethik.core;

import javafx.application.Application;
import javafx.collections.FXCollections;
import javafx.scene.Scene;
import javafx.scene.chart.*;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;

import java.util.Map;

public class FXBarGraph extends Application {
    public static Map<String, Integer> sentimentData;

    @Override
    public void start(Stage stage) {
        stage.setTitle("Sentiment Analysis - Bar Chart");

        // Define X and Y axes
        CategoryAxis xAxis = new CategoryAxis();
        xAxis.setLabel("Sentiment");

        NumberAxis yAxis = new NumberAxis();
        yAxis.setLabel("Count");

        // Create the BarChart
        BarChart<String, Number> barChart = new BarChart<>(xAxis, yAxis);
        barChart.setTitle("Review Sentiment Distribution");
        barChart.setLegendVisible(false); // Optional: Hide legend

        // Create data series
        XYChart.Series<String, Number> series = new XYChart.Series<>();

        XYChart.Data<String, Number> positive = new XYChart.Data<>("Positive", sentimentData.getOrDefault("Positive", 0));
        XYChart.Data<String, Number> negative = new XYChart.Data<>("Negative", sentimentData.getOrDefault("Negative", 0));
        XYChart.Data<String, Number> neutral = new XYChart.Data<>("Neutral", sentimentData.getOrDefault("Neutral", 0));

        series.getData().addAll(positive, negative, neutral);
        barChart.getData().add(series);

        // Apply custom colors after scene is shown
        barChart.setAnimated(false); // To ensure nodes are available immediately
        barChart.sceneProperty().addListener((obs, oldScene, newScene) -> {
            if (newScene != null) {
                positive.getNode().setStyle("-fx-bar-fill: green;");
                negative.getNode().setStyle("-fx-bar-fill: red;");
                neutral.getNode().setStyle("-fx-bar-fill: blue;");
            }
        });

        VBox vbox = new VBox(barChart);
        Scene scene = new Scene(vbox, 600, 400);

        stage.setScene(scene);
        stage.show();
    }

    public static void launchChart(Map<String, Integer> data) {
        sentimentData = data;
        launch();  // Launch JavaFX application
    }
}
