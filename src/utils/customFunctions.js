export function formatNumber(number) {
        if (number >= 1_000_000_000_000) {
            return (number / 1_000_000_000_000).toFixed(1).replace(/\.0$/, "") + "T" ; // Trillions
        } else if (number >= 1_000_000_000) {
            return (number / 1_000_000_000).toFixed(1).replace(/\.0$/, "")+ "B" ; // Billions
        } else if (number >= 1_000_000) {
            return (number / 1_000_000).toFixed(1).replace(/\.0$/, "")+ "M" ; // Millions
        } else if (number >= 1_000) {
            return (number / 1_000).toFixed(1).replace(/\.0$/, "") + "K"; // Thousands
        } else {
            return number ;
        }
    }