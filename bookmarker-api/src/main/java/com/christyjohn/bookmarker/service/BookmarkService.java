package com.christyjohn.bookmarker.service;

import com.christyjohn.bookmarker.dto.BookMarkViewModel;
import com.christyjohn.bookmarker.dto.BookmarkDTO;
import com.christyjohn.bookmarker.dto.BookmarksDTO;
import com.christyjohn.bookmarker.dto.CreateBookmarkRequest;
import com.christyjohn.bookmarker.entity.Bookmark;
import com.christyjohn.bookmarker.mapper.BookmarkMapper;
import com.christyjohn.bookmarker.repository.BookmarkRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.RequestParam;

import java.awt.print.Book;
import java.time.Instant;
import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class BookmarkService {

    private final BookmarkRepository repository;
    private final BookmarkMapper bookmarkMapper;

    @Transactional(readOnly = true)
    public BookmarksDTO getBookmarks(@RequestParam(name = "page", defaultValue = "1") Integer page) {
        int pageNo = page < 1 ? 0 : page - 1;
        Pageable pageable = PageRequest.of(pageNo, 10,
                Sort.Direction.DESC, "createdAt");
        Page<BookmarkDTO> bookmarkPage = repository.findBookMarks(pageable);
        return new BookmarksDTO(bookmarkPage);
    }

    @Transactional(readOnly = true)
    public BookmarksDTO searchBookmarks(String query, Integer page) {
        int pageNo = page < 1 ? 0 : page -1 ;
        Pageable pageable = PageRequest.of(pageNo, 10,
                Sort.Direction.DESC, "createdAt");
        Page<BookmarkDTO> bookmarkPage = repository.searchBookmarks(query, pageable);
        //Page<BookmarkDTO> bookmarkPage = repository.findByTitleContainsIgnoreCase(query, pageable);
        //Page<BookMarkViewModel> bookmarkVMPage = repository.findByTitleContainsIgnoreCase(query, pageable);
        return new BookmarksDTO(bookmarkPage);
        //return new BookMarkViewModel(bookmarkVMPage);
    }

    public BookmarkDTO createBookmark(CreateBookmarkRequest request) {
        Bookmark bookmark = new Bookmark(null, request.getTitle(), request.getUrl(), Instant.now());
        Bookmark savedBookmark = repository.save(bookmark);
        return bookmarkMapper.toDTO(savedBookmark);
    }
}
