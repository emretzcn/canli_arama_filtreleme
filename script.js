$(document).ready(function () {

    $("#search").on("keyup", function () {

        let value = $(this).val().toLowerCase();
        let found = false;

        $(".card").each(function () {
            let original = $(this).text();
            let lower = original.toLowerCase();

            if (lower.indexOf(value) > -1 && value !== "") {
                
                // Görünür yap
                $(this).show();

                found = true;

                // Highlight işlemi
                let start = lower.indexOf(value);
                let end = start + value.length;

                let highlighted =
                    original.substring(0, start) +
                    "<mark>" + original.substring(start, end) + "</mark>" +
                    original.substring(end);

                $(this).html(highlighted);

            } else {
                // Eğer arama kutusu boşsa tüm ürünleri temiz ve normal göster
                if (value === "") {
                    $(this).html(original);
                    $(this).show();
                    found = true;
                } else {
                    $(this).hide();
                }
            }
        });

        // Sonuç yoksa uyarı göster
        if (!found) {
            $("#notFound").fadeIn();
        } else {
            $("#notFound").fadeOut();
        }

    });

});
