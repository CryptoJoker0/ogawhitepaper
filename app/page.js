export default function Home() {
  return (
    <div style={{minHeight:'100vh',background:'#000',color:'#fff'}}>
      <section style={{padding:'80px 20px',textAlign:'center',borderBottom:'1px solid rgba(255,215,0,0.2)'}}>
        <img
          src="/logo.png"
          alt="OGAPE Logo"
          style={{width:'260px',maxWidth:'90%',marginBottom:'30px'}}
        />

        <h1 style={{
          fontSize:'72px',
          margin:'0',
          color:'#f5c542',
          fontWeight:'900'
        }}>
          OGAPE
        </h1>

        <p style={{
          fontSize:'28px',
          color:'#ffd700',
          marginTop:'10px',
          fontWeight:'bold'
        }}>
          THE FIRST APE ON X1
        </p>

        <p style={{
          maxWidth:'800px',
          margin:'40px auto',
          color:'#cfcfcf',
          lineHeight:'1.8',
          fontSize:'18px'
        }}>
          OGAPE is the first Ape NFT ecosystem launching on the X1 Blockchain — built for early believers, long-term holders, and the future of Web3 identity.
        </p>
      </section>

      <section style={{padding:'80px 20px',maxWidth:'1200px',margin:'0 auto'}}>
        <h2 style={{fontSize:'48px',color:'#f5c542'}}>Core Utilities</h2>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',
          gap:'20px',
          marginTop:'40px'
        }}>
          <div style={{background:'#111',padding:'30px',borderRadius:'20px',border:'1px solid rgba(255,215,0,0.2)'}}>
            <h3>💰 Hold & Earn</h3>
            <p style={{color:'#bbb'}}>Reward systems for long-term holders.</p>
          </div>

          <div style={{background:'#111',padding:'30px',borderRadius:'20px',border:'1px solid rgba(255,215,0,0.2)'}}>
            <h3>🚀 Early Token Access</h3>
            <p style={{color:'#bbb'}}>Priority access to future ecosystem launches.</p>
          </div>

          <div style={{background:'#111',padding:'30px',borderRadius:'20px',border:'1px solid rgba(255,215,0,0.2)'}}>
            <h3>🔒 NFT Staking</h3>
            <p style={{color:'#bbb'}}>Stake OGAPE NFTs and earn ecosystem rewards.</p>
          </div>
        </div>
      </section>

      <section style={{
        padding:'80px 20px',
        background:'#0a0a0a',
        borderTop:'1px solid rgba(255,215,0,0.15)'
      }}>
        <div style={{maxWidth:'1100px',margin:'0 auto'}}>
          <h2 style={{fontSize:'48px',color:'#f5c542',textAlign:'center'}}>Roadmap</h2>

          <div style={{
            display:'grid',
            gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',
            gap:'20px',
            marginTop:'50px'
          }}>
            {[
              ['Phase 1','Foundation'],
              ['Phase 2','Launch'],
              ['Phase 3','Utility'],
              ['Phase 4','Expansion']
            ].map((item,index)=>(
              <div key={index} style={{
                background:'#111',
                padding:'30px',
                borderRadius:'20px',
                border:'1px solid rgba(255,215,0,0.2)'
              }}>
                <p style={{color:'#ffd700',fontWeight:'bold'}}>{item[0]}</p>
                <h3>{item[1]}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer style={{
        textAlign:'center',
        padding:'40px 20px',
        borderTop:'1px solid rgba(255,215,0,0.1)',
        color:'#777'
      }}>
        © 2026 OGAPE X1 — The First Ape On X1
      </footer>
    </div>
  )
}
