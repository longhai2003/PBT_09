PBT_09

# PHẦN A 

 Câu A1

DOM Tree

```text
div#app
│
├── header
│   ├── h1
│   │   └── "Todo App"
│   │
│   └── nav
│       ├── a.active
│       ├── a
│       └── a
│
└── main
    ├── form#todoForm
    │   ├── input#todoInput
    │   └── button
    │
    └── ul#todoList
        ├── li.todo-item
        └── li.todo-item.completed
```

Query Selectors

```javascript
// h1
document.querySelector("h1");

// input trong form
document.querySelector("#todoForm input");

// tất cả todo-item
document.querySelectorAll(".todo-item");

// link active
document.querySelector("nav .active");

// li đầu tiên
document.querySelector("#todoList li");

// tất cả a trong nav
document.querySelectorAll("nav a");
```

Câu A2 

innerHTML
- Đọc hoặc ghi HTML
- Có thể render tags HTML

Ví dụ:
```javascript
div.innerHTML = "<b>Hello</b>";
```
textContent
- Chỉ xử lý text
- Không render HTML

Ví dụ:
```javascript
div.textContent = "<b>Hello</b>";
```

Kết quả hiển thị nguyên text

XSS

Code nguy hiểm:

```javascript
const userInput = document.querySelector("#search").value;
document.querySelector("#result").innerHTML = userInput;
```

Nếu user nhập:

```html
<img src=x onerror="alert('Hacked!')">
```

Script sẽ chạy.

 Cách sửa

```javascript
document.querySelector("#result").textContent = userInput;
```

---

Câu A3

 Khi click button

Output:

```text
BUTTON
INNER
OUTER
```
 Nếu dùng stopPropagation()

```javascript
e.stopPropagation();
```

Output:

```text
BUTTON
```

Vì event không bubble lên parent.

---

# PHẦN C

Câu C1 

Các lỗi
 1. Sai event name

Sai:
```javascript
addEventListener("onclick")
```

Đúng:
```javascript
addEventListener("click")
```

---
2. countDisplay là const nhưng gán lại

Sai:
```javascript
countDisplay = count;
```

Đúng:
```javascript
countDisplay.textContent = count;
```

---
3. innerHTML = null

Sai:
```javascript
historyList.innerHTML = null;
```

Đúng:
```javascript
historyList.innerHTML = "";
```

---
 4. item.remove thiếu ()

Sai:
```javascript
item.remove;
```

Đúng:
```javascript
item.remove();
```

---

### 5. localStorage trả về string

Sai:
```javascript
count = localStorage.getItem("count");
```

Đúng:
```javascript
count = Number(localStorage.getItem("count")) || 0;
```

---

 6. Không load history

Cần thêm:
```javascript
historyList.innerHTML = localStorage.getItem("history") || "";
```

---

7. innerHTML cho count không cần thiết

Nên dùng:
```javascript
countDisplay.textContent = count;
```

---

Câu C2 

1. Vì sao bind event lên 1000 elements là bad practice?

- Tốn RAM
- Tốn CPU
- Khó maintain

 Event Delegation

Bind 1 event lên parent:

```javascript
list.addEventListener("click", (e) => {
    if (e.target.matches(".delete-btn")) {
        e.target.parentElement.remove();
    }
});
```

---
 2. 

```javascript
const fragment = document.createDocumentFragment();

for (let i = 0; i < 1000; i++) {
    const div = document.createElement("div");
    div.textContent = `Item ${i}`;
    fragment.appendChild(div);
}

document.body.appendChild(fragment);
```
Vì sao nhanh hơn?

- Chỉ reflow 1 lần
- Tăng performance đáng kể