import { createStore } from 'vuex'

export default createStore({
  state: {
    cars: [
      {
        id: 1,
        name: "Koenigsegg",
        type: "Sport",
        fuelTank: 90,
        transmission: "Manual",
        capacity: 2,
        pricePerDay: 99.00,
        oldPrice: null,
        image: "/images/car1.png"
      },
      {
        id: 2,
        name: "Nissan GT-R",
        type: "Sport",
        fuelTank: 80,
        transmission: "Manual",
        capacity: 2,
        pricePerDay: 80.00,
        oldPrice: 100.00,
        image: "/images/car2.png"
      },
      {
        id: 3,
        name: "Rolls-Royce",
        type: "Sedan",
        fuelTank: 70,
        transmission: "Manual",
        capacity: 4,
        pricePerDay: 96.00,
        oldPrice: null,
        image: "/images/Car3.png"
      },
      {
        id: 4,
        name: "Nissan GT-R",
        type: "Sport",
        fuelTank: 80,
        transmission: "Manual",
        capacity: 2,
        pricePerDay: 80.00,
        oldPrice: 100.00,
        image: "/images/Car4.png"
      },
      {
        id: 5,
        name: "All New Rush",
        type: "SUV",
        fuelTank: 70,
        transmission: "Manual",
        capacity: 6,
        pricePerDay: 72.00,
        oldPrice: 80.00,
        image: "/images/Car5.png",
        isRecommended: true
      },
      {
        id: 6,
        name: "CR-V",
        type: "SUV",
        fuelTank: 80,
        transmission: "Manual",
        capacity: 6,
        pricePerDay: 80.00,
        oldPrice: null,
        image: "/images/Car6.png"
      },
      {
        id: 7,
        name: "All New Terios",
        type: "SUV",
        fuelTank: 90,
        transmission: "Manual",
        capacity: 6,
        pricePerDay: 74.00,
        oldPrice: null,
        image: "/images/Car7.png"
      },
      {
        id: 8,
        name: "CR-V",
        type: "SUV",
        fuelTank: 80,
        transmission: "Manual",
        capacity: 6,
        pricePerDay: 80.00,
        oldPrice: null,
        image: "/images/Car8.png"
      }
    ]
  },

  mutations: {
    ADD_CAR(state, car) {
      state.cars.push(car);
    },
    DELETE_CAR(state, carId) {
      state.cars = state.cars.filter((car) => car.id !== carId);
    }
  },

  actions: {
    addCar({ commit }, carData) {
      commit("ADD_CAR", {
        id: Date.now(),
        name: carData.name,
        type: carData.type,
        fuelTank: carData.fuelTank,
        transmission: carData.transmission,
        capacity: carData.capacity,
        pricePerDay: carData.pricePerDay,
        oldPrice: carData.oldPrice,
        image: carData.image || "/images/default.png"
      });
    },
    deleteCar({ commit }, carId) {
      commit("DELETE_CAR", carId);
    }
  }
});