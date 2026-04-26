function App() {
  return (
    <>
      <Header />
      <Hero />
      <Reasons />
      <Issues />
      <NavyBand>次のページで、サービスの詳細をご紹介します</NavyBand>
      <Service />
      <NavyBand>次のページで、教育方針をご紹介します</NavyBand>
      <Method />
      <NavyBand>続いて、料金プランをご案内します</NavyBand>
      <Pricing />
      <NavyBand>最後に、よくあるご質問をまとめました</NavyBand>
      <FAQ />
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
