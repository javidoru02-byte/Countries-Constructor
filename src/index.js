function Country(title, capital, population, area) {
  this.title = title;
  this.capital = capital;
  this.population = population;
  this.area = area;
}

Country.prototype.showCountry = function () {
  console.log(
    `Країна - ${this.title}. Cтолиця - ${this.capital}. Населення - ${this.population}. 
      Площа - ${this.area}`,
  );
};

const firstCountry = new Country(
  "Україна",
  "Київ",
  "33 443 млн",
  "603 628 квадратних кілометрів",
);
const secondCountry = new Country(
  "Китай",
  "Пекін",
  "1 41 млрд",
  "9,60 млн квадратних кілометрів",
);

const showKeyAndValue = function (keyValueCountry) {
  for (const key in keyValueCountry) {
    if (keyValueCountry.hasOwnProperty(key)) {
      console.log(`${key}: ${keyValueCountry[key]}`);
    }
  }
};

firstCountry.showCountry();
secondCountry.showCountry();

showKeyAndValue(firstCountry);
