document.addEventListener("DOMContentLoaded", () => {
    const content = document.getElementById("content"); 
    const links = document.querySelectorAll(".menu_link"); 

    links.forEach(link => {
        link.addEventListener("click", async (e) => {
            e.preventDefault();

            // 1. Đổi màu menu active
            document.querySelector(".sidebar li.active")?.classList.remove("active");
            link.parentElement.classList.add("active");

            // 2. Lấy nội dung trang
            const url = link.getAttribute("data-page");
            const response = await fetch(url);
            const html = await response.text();

            // 3. Tạo trang mới (ẩn sẵn)
            const newPage = document.createElement("div");
            newPage.classList.add("page_content"); 
            newPage.innerHTML = html;
            content.appendChild(newPage);

            // 4. Xử lý hiệu ứng Slide
            const oldPage = content.querySelector(".page_content.active");
            
            setTimeout(() => {
                // Đẩy trang cũ đi
                if (oldPage) {
                    oldPage.classList.remove("active");
                    oldPage.classList.add("exit");
                    setTimeout(() => oldPage.remove(), 500); // Xóa sau khi chạy xong hiệu ứng
                }
                // Trượt trang mới vào
                newPage.classList.add("active");
            }, 10);
        });
    });

    // Tự động vào trang đầu tiên
    if(links.length > 0) links[0].click();
});