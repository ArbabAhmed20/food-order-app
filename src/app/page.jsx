import styles from './page.module.css'
import Image from "next/image";
import Hero from "../../../food-order-app/public/hero.png"

export default function Home() {
  return (
   <div className={styles.container}>
       <div>
           <div className={styles.item}>
            <h1 className={styles.title}>Better Design for Your Digital Products</h1>
               <p className={styles.description}>
                   Turning your Idea into Reality. We Bring together the teams from the Global Tech Industry.
               </p>
               <button className={styles.button}>See Our Works</button>
           </div>
           <div className={styles.item}>

           </div>
       </div>
       <Image src={Hero} alt={""} className={styles.img}></Image>
   </div>
  )
}
