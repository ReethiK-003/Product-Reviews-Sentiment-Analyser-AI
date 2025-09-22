package com.reethik.core.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReviewsFilterRequest {
    private int page;
    private int size;
    private String sortBy;
    private String sortDirection;
    private String startDate;
    private String endDate;
}
