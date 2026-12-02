# Lab 1-2: Client-Server Architecture & HTTP in Browser DevTools (CO1)

1. Open any site (e.g. https://developer.mozilla.org) in Chrome/Edge. Press **F12** -> **Network** tab -> reload (Ctrl+R).
2. Click the first request (the HTML document) and note:
   - **General**: Request URL, Request Method (GET), Status Code (200 / 301 / 404)
   - **Request Headers**: Host, User-Agent, Accept, Cookie
   - **Response Headers**: Content-Type, Content-Length, Server, Cache-Control
3. Filter by Doc / CSS / JS / Img and see each file fetched separately.
4. Visit a non-existent URL (e.g. /nopage) and record the **404** status.
5. Submit a form on `lab11-12-registration-form` using `method="post"` and compare GET vs POST in the Network tab.

| Item | What you observed |
|------|-------------------|
| Method | |
| Status code | |
| Content-Type | |
| Number of requests | |
| Total transfer size | |
