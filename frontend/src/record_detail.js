const params = new URLSearchParams(location.search);

const id = params.get("id");

document.getElementById("editBtn").href =
    "record_edit.html?id=" + encodeURIComponent(id);

fetch("http://localhost:8081/record?id=" + id)
.then(response => response.json())
.then(record => {

    document.getElementById("title").textContent =
        record.title;

    document.getElementById("event_date").textContent =
        record.event_date;

    document.getElementById("purpose").textContent =
        record.purpose;

    document.getElementById("location").textContent =
        record.location;

    document.getElementById("transportation").textContent =
        record.transportation;

    document.getElementById("impression").textContent =
        record.impression;
});

document.getElementById("deleteBtn").addEventListener("click", function() {
    if (!confirm("この投稿を削除しますか？")) {
        return;
    }

    fetch("http://localhost:8081/record?id=" + encodeURIComponent(id), {
        method: "DELETE"
    })
    .then(response => {
        if (response.status === 200) {
            alert("削除成功");
            location.href = "history.html";
        } else if (response.status === 404) {
            alert("対象データが存在しません");
        } else {
            alert("削除に失敗しました（HTTP " + response.status + "）");
        }
    })
    .catch(() => alert("通信エラーにより削除できませんでした"));
});