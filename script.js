$(function () {
    let currentRequest = null;

    $("#search-form").on("submit", function (event) {
        // Förhindrar att formuläret laddar om sidan.
        event.preventDefault();

        const city = $("#city-input").val().trim();

        if (!city) {
            $("#status-message").text("Please enter a city.");
            return;
        }

        // Avbryt en tidigare sökning om den fortfarande pågår.
        if (currentRequest) {
            currentRequest.abort();
        }

        $("#weather-result").prop("hidden", true);
        $("#status-message").text("Loading weather...");

        currentRequest = $.ajax({
            url: "https://api.openweathermap.org/data/2.5/weather",
            method: "GET",
            dataType: "json",
            timeout: 10000,
            data: {
                q: city,
                appid: WEATHER_API_KEY,
                units: "metric"
            }
        })
            .done(function (data) {
                const weather = data.weather[0];

                $("#weather-city").text(data.name);

                $("#weather-icon").attr({
                    src: `https://openweathermap.org/img/wn/${weather.icon}@2x.png`,
                    alt: weather.description
                });

                $("#weather-temperature").text(
                    Math.round(data.main.temp)
                );

                $("#weather-wind").text(data.wind.speed);

                $("#status-message").text("");
                $("#weather-result").prop("hidden", false);
            })
            .fail(function (xhr, textStatus) {
                if (textStatus === "abort") {
                    return;
                }

                let message = "Could not fetch weather. Please try again.";

                if (xhr.status === 404) {
                    message = "City not found. Please try another city.";
                } else if (xhr.status === 401) {
                    message = "API key not accepted. Check your API key.";
                } else if (textStatus === "timeout") {
                    message = "The request timed out. Please try again.";
                }

                $("#status-message").text(message);
            })
            .always(function () {
                currentRequest = null;
            });
    });
});