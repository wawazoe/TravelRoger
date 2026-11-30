console.log("record_edit.js 読み込まれた");

// 編集する投稿のデータを取得
window.onload = function() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    fetch("http://localhost:8081/record?id=" + id)
        .then(res => res.json())
        .then(data => {
            document.getElementById("title").value = data.title;
            document.getElementById("event_date").value = data.event_date;
            document.getElementById("purpose").value = data.purpose;
            document.getElementById("location").value = data.location;
            document.getElementById("transportation").value = data.transportation;
            document.getElementById("impression").value = data.impression;
        });
};


// 保存ボタン
document.getElementById("saveBtn").addEventListener("click", function(event) {
    event.preventDefault();

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const body = new URLSearchParams({
        title: document.getElementById("title").value,
        event_date: document.getElementById("event_date").value,
        purpose: document.getElementById("purpose").value,
        location: document.getElementById("location").value,
        transportation: document.getElementById("transportation").value,
        impression: document.getElementById("impression").value
    });

    fetch("http://localhost:8081/record?id=" + encodeURIComponent(id), {
        method: "PUT",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: body.toString()
    })
    .then(res => res.text())
    .then(data => {
        if (data === "OK") {
            alert("更新成功");
            location.href = "record_detail.html?id=" + encodeURIComponent(id);
        } else {
            alert("更新失敗");
        }
    })
    .catch(() => alert("更新に失敗しました"));
});