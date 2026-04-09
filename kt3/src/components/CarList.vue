<script>
export default {
  name: 'CarList',
  data() {
    return {
      newCar: {
        name: "",
        type: "",
        fuelTank: "",
        transmission: "",
        capacity: "",
        pricePerDay: "",
        oldPrice: "",
        image: null
      }
    }
  },
  computed: {
    cars() {
      return this.$store.state.cars
    },
    popularCars() {
      return this.$store.state.cars.slice(0, 4)
    },
    recommendationCars() {
      return this.$store.state.cars.slice(4)
    }
  },
  methods: {
    addCar() {
      this.$store.dispatch("addCar", {
        name: this.newCar.name,
        type: this.newCar.type,
        fuelTank: this.newCar.fuelTank,
        transmission: this.newCar.transmission,
        capacity: this.newCar.capacity,
        pricePerDay: this.newCar.pricePerDay,
        oldPrice: this.newCar.oldPrice,
        image: this.newCar.image,
      })
      
      this.newCar = {
        name: "",
        type: "",
        fuelTank: "",
        transmission: "",
        capacity: "",
        pricePerDay: "",
        oldPrice: "",
        image: null
      }
    },
    deleteCar(carId) {
      this.$store.dispatch("deleteCar", carId)
    },
    handleImageUpload(event) {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.newCar.image = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    }
  }
}
</script>

<template>
  <div class="add-form">
    <h3>Добавить автомобиль</h3>
    <div class="input-form">
      <input type="text" v-model="newCar.name" placeholder="Имя..." />
      <input type="text" v-model="newCar.type" placeholder="Тип" />
      <input type="number" v-model="newCar.fuelTank" placeholder="Бензобак" />
      <input type="text" v-model="newCar.transmission" placeholder="Коробка передач" />
      <input type="number" v-model="newCar.capacity" placeholder="Вместимость" />
      <input type="number" v-model="newCar.pricePerDay" placeholder="Цена на сегодняшний день" />
      <input type="text" v-model="newCar.oldPrice" placeholder="Старая цена" />
      <input type="file" @change="handleImageUpload" accept="image/*" ref="fileInput" />
      <button @click="addCar">Добавить</button>
    </div>
  </div>

  <div class="car-list">
    <div class="section">
      <div class="section-header">
        <h2>Popular Car</h2>
        <a href="#" class="view-all">View All</a>
      </div>
      
      <div class="cars-grid">
        <div v-for="car in popularCars" :key="car.id" class="car-card">
          <span><img src="/images/Like2.png" alt=""></span>
          <div class="car-name">{{ car.name }}</div>
          <div class="car-type">{{ car.type }}</div>
          
          <img :src="car.image" :alt="car.name" class="car-image">
          
          <div class="car-specs">
            <span class="benzin"> <img src="/images/benzin.png" alt=""> {{ car.fuelTank }}L</span>
            <span class="manual"> <img src="/images/manual.png" alt=""> {{ car.transmission }}</span>
            <span class="people"><img src="/images/people.png" alt=""> {{ car.capacity }} People</span>
          </div>
          
          <div class="car-price">
            <span class="current-price">${{ car.pricePerDay }}/day</span>
            <span v-if="car.oldPrice" class="old-price">${{ car.oldPrice }}</span>
          </div>
          
          <button class="rent-btn">Rent Now</button>
          <button class="delete-btn" @click="deleteCar(car.id)">Удалить</button>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <h2>Recommendation Car</h2>
        <a href="#" class="view-all">View All</a>
      </div>
      
      <div class="cars-grid">
        <div v-for="car in recommendationCars" :key="car.id" class="car-card">
          <span><img src="/images/Like2.png" alt=""></span>
          <div class="car-name">{{ car.name }}</div>
          <div class="car-type">{{ car.type }}</div>
          
          <img :src="car.image" :alt="car.name" class="car-image">
          
          <div class="car-specs">
            <span class="benzin"> <img src="/images/benzin.png" alt=""> {{ car.fuelTank }}L</span>
            <span class="manual"> <img src="/images/manual.png" alt=""> {{ car.transmission }}</span>
            <span class="people"><img src="/images/people.png" alt="">{{ car.capacity }} People</span>
          </div>
          
          <div class="car-price">
            <span class="current-price">${{ car.pricePerDay }}/day</span>
            <span v-if="car.oldPrice" class="old-price">${{ car.oldPrice }}</span>
          </div>
          
          <button class="rent-btn">Rent Now</button>
          <button class="delete-btn" @click="deleteCar(car.id)">Удалить</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.add-form {
  max-width: 500px;
  margin: 20px auto;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.add-form h3 {
  text-align: center;
  margin-bottom: 20px;
}

.input-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.input-form input {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.input-form button {
  padding: 10px;
  background: #000000;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.car-list {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.section {
  margin-bottom: 60px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.section-header h2 {
  font-size: 18px;
  font-weight: 600;
  color: #90A3BF;
  letter-spacing: 1px;
}

.view-all {
  color: #3563E9;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
}

.view-all:hover {
  text-decoration: underline;
}

.cars-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.car-card {
  position: relative;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s;
}

.car-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.car-name {
  font-size: 20px;
  font-weight: 700;
  color: #1A202C;
  margin-bottom: 4px;
}

.car-type {
  font-size: 14px;
  color: #90A3BF;
  margin-bottom: 30px;
}

.car-image {
  width: 100%;
  height: auto;
  object-fit: contain;
  margin-bottom: 30px;
}

.car-specs {
  display: flex;
  justify-content: space-between;
  margin-bottom: 25px;
  font-size: 14px;
  color: #5A6A8A;
}

.car-specs span {
  display: flex;
  align-items: center;
  gap: 5px;
}

.car-specs img {
  width: 16px;
  height: 16px;
}

.car-price {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 20px;
}

.current-price {
  font-size: 18px;
  font-weight: 700;
  color: #1A202C;
}

.old-price {
  font-size: 14px;
  color: #90A3BF;
  text-decoration: line-through;
}

.rent-btn {
  width: 100%;
  padding: 12px;
  background: #3563E9;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.rent-btn:hover {
  background: #2546b3;
}

.delete-btn {
  width: 100%;
  margin-top: 10px;
  padding: 8px;
  background: #dc2626;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.delete-btn:hover {
  background: #b91c1c;
}



</style>