<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>รายการสินค้า</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-grid>
        <ion-row>
          <ion-col
            size="12"
            size-sm="6"
            size-md="4"
            v-for="item in products"
            :key="item.id"
          >
            <ProductCard
              :product="item"
              @view-detail="goDetail"
            />
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>

<script>
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol
} from "@ionic/vue";

import ProductCard from "@/components/Productcard.vue";

export default {
  name: "ProductList",
  components: {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    ProductCard
  },
  data() {
    return {
      products: [
        {
          id: 1,
          name: "โน้ตบุ๊ก Gaming",
          price: 25900,
          image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
        },
        {
          id: 2,
          name: "หูฟังไร้สาย",
          price: 1990,
          image: "data:image/jpeg;base64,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"
        },
        {
          id: 3,
          name: "สมาร์ทโฟน",
          price: 15900,
          image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
        }
      ]
    };
  },
  methods: {
    goDetail(id) {
      alert("ดูรายละเอียดสินค้า ID: " + id);
      // router.push(`/products/${id}`) ← ใช้จริง
    }
  }
};
</script>