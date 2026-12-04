export type ClientLogo = {
  name: string;
  image: string;
};

export const clientLogos = [
  { name: "Taj", image: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Taj_Hotels_logo.svg" },
  { name: "L&T", image: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Larsen-%26-Toubro-Logo.svg" },
  { name: "Godrej", image: "https://upload.wikimedia.org/wikipedia/commons/9/97/Godrej_Logo.svg" },
  { name: "Shapoorji Pallonji", image: "https://shapoorji.in/wp-content/uploads/2017/09/SP.png" },
  { name: "Reliance", image: "https://rilstaticasset.akamaized.net/sites/default/files/2023-02/L.1.jpg" },
  { name: "Adani", image: "https://www.adani.com/-/media/project/adaniv1/media-kit/news-media-kit-page/3-4.jpg" },
  { name: "S D Corp", image: "https://res.cloudinary.com/protenders/image/upload/s--o2emdljQ--/c_limit%2Cd_default_logo%2Cdpr_auto%2Cf_auto%2Cfl_progressive%3Asemi%2Cq_auto%3Aeco%2Cw_auto%3A100/cbr4djj3ewnl4arorq54.png" },
  { name: "K Raheja Corp", image: "https://www.krahejacorp.com/Frontend/img/logo-blue.png" },
  { name: "Lexus", image: "https://pngimg.com/uploads/lexus/lexus_PNG23.png" },
  { name: "Hyundai", image: "https://upload.wikimedia.org/wikipedia/commons/4/44/Hyundai_Motor_Company_logo.svg" },
  { name: "Mahindra", image: "https://upload.wikimedia.org/wikipedia/commons/1/16/Mahindra_Rise_New_Logo.svg" },
  { name: "Hermès", image: "https://toppng.com/uploads/preview/hermes-logo-vector-download-free-11574230812ks6fjo0jct.png" },
] as const satisfies readonly ClientLogo[];
