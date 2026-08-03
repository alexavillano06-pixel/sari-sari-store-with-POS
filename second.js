// ===============================
// GET TRANSACTIONS FROM CHECKOUT
// ===============================

let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];




// ===============================
// DISPLAY TRANSACTION TABLE
// ===============================

let table = document.getElementById("transactionTable");



transactions.forEach(transaction => {


    let row = document.createElement("tr");



    row.innerHTML = `

        <td>
            ${transaction.transaction_id}
        </td>


        <td>
            ${transaction.customer_name
            ? transaction.customer_name
            : ""
        }
        </td>


        <td>
    ${new Date(transaction.date).toLocaleDateString("en-PH")}
</td>


<td>
    ${new Date(transaction.date).toLocaleTimeString("en-PH", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        })}
</td>

        <td>
            ₱${Number(transaction.total_amount).toFixed(2)}
        </td>


        <td>
            ₱${Number(transaction.payment).toFixed(2)}
        </td>


        <td>
            ₱${Number(transaction.change).toFixed(2)}
        </td>



        <td>

            <button 
            class="view-btn"
            onclick="viewReceipt('${transaction.transaction_id}')">

                View

            </button>

        </td>

    `;



    table.appendChild(row);


});






// ===============================
// VIEW PREVIOUS RECEIPT
// ===============================


function viewReceipt(id) {


    let selectedTransaction = transactions.find(
        transaction => transaction.transaction_id === id
    );



    if (!selectedTransaction) {

        alert("Receipt not found");

        return;

    }




    // SEND SELECTED RECEIPT TO PRINT.HTML

    localStorage.setItem(
        "receiptData",
        JSON.stringify(selectedTransaction)
    );



    window.location.href = "print.html";


}






// ===============================
// CURRENT DATE AND TIME
// ===============================


function updateDateTime() {


    let now = new Date();



    let date =
        document.getElementById("currentDate");


    let time =
        document.getElementById("currentTime");



    if (date) {

        date.innerHTML =
            now.toLocaleDateString();

    }



    if (time) {

        time.innerHTML =
            now.toLocaleTimeString();

    }


}



setInterval(updateDateTime, 1000);

updateDateTime();







// ===============================
// BACK BUTTON
// ===============================


function goBack() {

    window.location.href = "index.html";

}