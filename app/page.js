"use client";
const services = [
  {
    name: "นัดหมายออนไลน์",
    description: "นัดหมายแพทย์ล่วงหน้า",
    image: "photo-1576091160399-112ba8d25d1d",
  },
  {
    name: "จองคิวตรวจรักษา",
    description: "จองคิวเข้ารับบริการ",
    image: "photo-1631815588090-d4bfec5b1ccb",
  },
  {
    name: "ผลตรวจและใบสั่งยา",
    description: "ตรวจสอบผลและรายการยา",
    image: "photo-1579684385127-1ef15d508118",
  },
  {
    name: "ดูแลครอบครัว",
    description: "จัดการข้อมูลสุขภาพครอบครัว",
    image: "photo-1511895426328-dc8714191300",
  },
  {
    name: "เจาะเลือดใกล้บ้าน",
    description: "ค้นหาจุดบริการเจาะเลือด",
    image: "photo-1615461066841-6116e61058f4",
  },
  {
    name: "สิทธิ์และชำระเงิน",
    description: "ตรวจสอบสิทธิ์และค่าใช้จ่าย",
    image: "photo-1556742049-0cfed4f6a45d",
  },
  {
    name: "จัดส่งยาถึงบ้าน",
    description: "รับยาผ่านบริการจัดส่ง",
    image: "photo-1584308666744-24d5c474f2ae",
  },
  {
    name: "ติดตามพัสดุ",
    description: "ตรวจสอบสถานะการจัดส่ง",
    image: "photo-1586528116311-ad8dd3c8310d",
  },
  {
    name: "ใบรับรองแพทย์ดิจิทัล",
    description: "ดูเอกสารรับรองแพทย์",
    image: "photo-1450101499163-c8848c66ca85",
  },
];

export default function Home() {
  return (
    <main>
      <header className="hero">
        <div className="hero-overlay">
          <div className="brand">SMART OPD</div>
          <p className="subtitle">บริการสุขภาพออนไลน์</p>
          <h1>สุขภาพดี เริ่มต้นได้ง่ายๆ</h1>
          <p>เชื่อมต่อทุกบริการโรงพยาบาลได้ในที่เดียว</p>
        </div>
      </header>

      <section className="welcome">
        <h2>สวัสดี 👋</h2>
        <p>ยินดีต้อนรับเข้าสู่ระบบ SMART OPD</p>
      </section>

      <section className="services">
        <div className="section-heading">
          <h2>บริการของเรา</h2>
          <span>9 บริการ</span>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <button className="service-card" key={index}>
              <img
                src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=600&q=80`}
                alt={service.name}
              />
              <div className="card-content">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <footer>
        <p>SMART OPD</p>
        <span>บริการสุขภาพที่สะดวกสำหรับทุกคน</span>
      </footer>

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #f3f7fb;
          color: #19334a;
          font-family: Arial, sans-serif;
        }

        .hero {
          min-height: 280px;
          background-image: url("https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=85");
          background-size: cover;
          background-position: center;
          border-radius: 0 0 28px 28px;
          overflow: hidden;
        }

        .hero-overlay {
          min-height: 280px;
          padding: 35px 7%;
          color: white;
          background: linear-gradient(
            90deg,
            rgba(0, 42, 75, 0.88),
            rgba(0, 75, 120, 0.35)
          );
        }

        .brand {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .subtitle {
          margin-top: 5px;
          font-size: 14px;
        }

        .hero h1 {
          margin-top: 45px;
          margin-bottom: 8px;
          font-size: 27px;
        }

        .welcome {
          padding: 22px 7% 10px;
        }

        .welcome h2 {
          margin-bottom: 5px;
          color: #087fba;
        }

        .welcome p {
          margin-top: 5px;
          color: #718397;
        }

        .services {
          padding: 15px 6% 35px;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .section-heading h2 {
          font-size: 21px;
        }

        .section-heading span {
          color: #087fba;
          font-size: 14px;
        }

        .service-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .service-card {
          padding: 0;
          border: none;
          border-radius: 17px;
          overflow: hidden;
          background: white;
          text-align: left;
          box-shadow: 0 5px 18px rgba(30, 70, 100, 0.10);
          cursor: pointer;
        }

        .service-card img {
          width: 100%;
          height: 125px;
          display: block;
          object-fit: cover;
        }

        .card-content {
          padding: 12px;
        }

        .card-content h3 {
          margin: 0 0 7px;
          font-size: 15px;
          color: #087fba;
        }

        .card-content p {
          margin: 0;
          font-size: 12px;
          color: #718397;
          line-height: 1.5;
        }

        footer {
          padding: 25px;
          text-align: center;
          background: #087fba;
          color: white;
        }

        footer p {
          font-weight: bold;
          letter-spacing: 2px;
        }

        footer span {
          font-size: 12px;
        }

        @media (min-width: 768px) {
          .service-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .hero {
            min-height: 340px;
          }

          .hero-overlay {
            min-height: 340px;
          }
        }
      `}</style>
    </main>
  );
}
