<template>
  <ion-card class="product-card">
    <img :src="product.image" />

    <ion-card-header>
      <ion-card-title>{{ product.name }}</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <p>
        ราคา:
        <span>{{ product.price.toLocaleString() }}</span> บาท
      </p>

      <ion-button
        expand="block"
        color="primary"
        @click="viewDetail"
      >
        ดูรายละเอียด
      </ion-button>
    </ion-card-content>
  </ion-card>
</template>

<script>
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton
} from "@ionic/vue";

export default {
  name: "ProductCard",
  components: {
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton
  },
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  methods: {
    viewDetail() {
      this.$emit("view-detail", this.product.id);
    }
  }
};
</script>

<style scoped>
.product-card {
  border-radius: 16px;
  transition: 0.25s ease;
}

.product-card:hover {
  transform: translateY(-4px);
}

img {
  width: 100%;
  height: 220px;
  object-fit: cover;
}

p {
  font-size: 14px;
  margin-bottom: 12px;
}

span {
  font-weight: bold;
  color: #0d6efd;
}
</style>