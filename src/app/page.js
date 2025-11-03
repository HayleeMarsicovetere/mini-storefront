import Catalog from '../components/Catalog';

//sets up the style format for the page and puts products on website
export default function Home() {
  return (
    <div>
      <main style={{padding : 16 }}>
        <h1>Mini Storefront</h1>
        <Catalog/>
      </main>
    </div>
  );
}
