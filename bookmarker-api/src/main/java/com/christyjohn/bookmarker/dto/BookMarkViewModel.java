package com.christyjohn.bookmarker.dto;

import java.time.Instant;

public interface BookMarkViewModel {

    Long getId();
    String getTitle();
    String getUrl();
    Instant getCreatedAt();
}
