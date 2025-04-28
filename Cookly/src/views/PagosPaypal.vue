<template>
    <div class="pagos-paypal-container">
      <AppHeader />
      
      <div class="container">
        <div class="payment-header">
          <h1>Finaliza tu suscripción Premium</h1>
          <p>Estás a un paso de desbloquear todas las funciones premium</p>
        </div>
        
        <div class="payment-summary">
          <h2>Resumen de tu compra</h2>
          <div class="plan-details">
            <p><strong>Plan seleccionado:</strong> {{ planName }}</p>
            <p><strong>Precio:</strong> ${{ monto }} MXN</p>
            <p><strong>Periodo:</strong> {{ planPeriod }}</p>
          </div>
        </div>
        
        <div class="payment-methods">
          <h2>Método de pago</h2>
          <div id="paypal-button-container"></div>
          
          <div class="alternative-methods">
            <button @click="simulateSuccess" class="demo-button">
              Simular Pago Exitoso (Solo para demo)
            </button>
          </div>
        </div>
      </div>
      
      <AppFooter />
    </div>
  </template>
  
  <script>
  import AppHeader from '@/components/Header.vue';
  import AppFooter from '@/components/AppFooter.vue';
  import { getAuth } from 'firebase/auth';
  import { getFirestore, doc, setDoc } from 'firebase/firestore';
  
  export default {
    name: 'PagosPaypal',
    components: {
      AppHeader,
      AppFooter
    },
    data() {
      return {
        monto: '0',
        planType: '',
        loading: true,
        paypalScriptLoaded: false
      };
    },
    computed: {
      planName() {
        return this.planType === 'monthly' ? 'Plan Mensual' : 'Plan Anual';
      },
      planPeriod() {
        return this.planType === 'monthly' ? '1 mes' : '1 año';
      }
    },
    mounted() {
      this.planType = this.$route.query.plan || localStorage.getItem('selectedPlan') || 'monthly';
      this.monto = this.$route.query.amount || (this.planType === 'monthly' ? '60' : '600');
      
      this.loadPayPalScript();
    },
    methods: {
      loadPayPalScript() {
        const script = document.createElement('script');
        script.src = `https://www.paypal.com/sdk/js?client-id=AX1yy4QphQPRNGzg_v0t_rXny3qTDbtWqmWO2lWvwrFoS4x8sUgE4kllC75rHzKlDtWjmYV9tsQUxHaa&currency=MXN`;
        script.onload = () => {
          this.paypalScriptLoaded = true;
          this.setupPayPalButtons();
        };
        document.body.appendChild(script);
      },
      setupPayPalButtons() {
        if (!window.paypal) {
          console.error('PayPal SDK no está disponible');
          return;
        }
        
        paypal.Buttons({
          createOrder: (data, actions) => {
            return actions.order.create({
              purchase_units: [{
                description: `Cookly Premium - ${this.planName}`,
                amount: {
                  value: this.monto
                }
              }]
            });
          },
          onApprove: async (data, actions) => {
            try {
              const order = await actions.order.capture();
              await this.handlePaymentSuccess(order);
              alert(`¡Pago exitoso! ${order.payer.name.given_name}, ahora eres usuario Premium.`);
              this.$router.push('/saved');
            } catch (error) {
              console.error('Error al procesar el pago:', error);
              alert('Ocurrió un error al procesar tu pago. Por favor intenta nuevamente.');
            }
          },
          onError: (err) => {
            console.error('Error en el pago con PayPal:', err);
            alert('Ocurrió un error durante el proceso de pago. Por favor intenta nuevamente.');
          }
        }).render('#paypal-button-container');
      },
      async handlePaymentSuccess(order) {
        const auth = getAuth();
        const user = auth.currentUser;
        
        if (!user) {
          throw new Error('Usuario no autenticado');
        }
        
        const db = getFirestore();
        const userRef = doc(db, 'users', user.uid);
        
        await setDoc(userRef, {
          isPremium: true,
          premiumSince: new Date(),
          planType: this.planType,
          paymentMethod: 'paypal',
          lastPayment: new Date(),
          nextPayment: this.calculateNextPayment()
        }, { merge: true });
      },
      calculateNextPayment() {
        const nextDate = new Date();
        if (this.planType === 'monthly') {
          nextDate.setMonth(nextDate.getMonth() + 1);
        } else {
          nextDate.setFullYear(nextDate.getFullYear() + 1);
        }
        return nextDate;
      },
      // Simular el pago meramento demostración por el momento
      simulateSuccess() {
        this.handlePaymentSuccess({
          payer: {
            name: {
              given_name: 'Usuario de Demo'
            }
          }
        });
        alert('Pago simulado con éxito. Ahora tienes acceso Premium.');
        this.$router.push('/saved');
      }
    }
  };
  </script>
  
  <style scoped>
  .pagos-paypal-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  
  .container {
    flex: 1;
    max-width: 800px;
    margin: 0 auto;
    padding: 30px 20px;
  }
  
  .payment-header {
    text-align: center;
    margin-bottom: 40px;
  }
  
  .payment-header h1 {
    color: #ff9f1c;
    font-size: 2.2rem;
    margin-bottom: 10px;
  }
  
  .payment-summary {
    background: #fff9f0;
    border-radius: 10px;
    padding: 20px;
    margin-bottom: 30px;
  }
  
  .payment-summary h2 {
    color: #333;
    margin-bottom: 15px;
    font-size: 1.5rem;
  }
  
  .plan-details p {
    margin-bottom: 8px;
    font-size: 1.1rem;
  }
  
  .payment-methods {
    background: white;
    border-radius: 10px;
    padding: 20px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }
  
  .payment-methods h2 {
    margin-bottom: 20px;
    font-size: 1.5rem;
    color: #333;
  }
  
  #paypal-button-container {
    margin: 20px 0;
  }
  
  .alternative-methods {
    margin-top: 30px;
    border-top: 1px solid #eee;
    padding-top: 20px;
  }
  
  .demo-button {
    width: 100%;
    padding: 12px;
    background: #4CAF50;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.3s;
  }
  
  .demo-button:hover {
    background: #3e8e41;
  }
  
  @media (max-width: 768px) {
    .container {
      padding: 20px 15px;
    }
    
    .payment-header h1 {
      font-size: 1.8rem;
    }
  }
  </style>