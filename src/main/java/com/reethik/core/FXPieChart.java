package com.reethik.core;

import javafx.application.Application;
import javafx.collections.FXCollections;
import javafx.collections.ObservableList;
import javafx.scene.Scene;
import javafx.scene.chart.PieChart;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;

import java.util.Map;

public class FXPieChart extends Application {
    public static Map<String, Integer> sentimentData;

    @Override
    public void start(Stage stage) {
        stage.setTitle("Sentiment Analysis Chart");

        ObservableList<PieChart.Data> pieData = FXCollections.observableArrayList(
                new PieChart.Data("Positive", sentimentData.getOrDefault("Positive", 0)),
                new PieChart.Data("Negative", sentimentData.getOrDefault("Negative", 0)),
                new PieChart.Data("Neutral", sentimentData.getOrDefault("Neutral", 0))
        );

        PieChart chart = new PieChart(pieData);
        chart.setTitle("Review Sentiment Distribution");

        VBox vbox = new VBox(chart);
        Scene scene = new Scene(vbox, 600, 400);
        stage.setScene(scene);
        stage.show();
    }

    public static void launchChart(Map<String, Integer> data) {
        sentimentData = data;
        launch();  // JavaFX Application launch
    }
}
