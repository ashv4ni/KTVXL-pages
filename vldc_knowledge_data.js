window.VLDC_KNOWLEDGE_DATA = {
  "subject": "Vật Lý Đại Cương (Vật Lý A2/A3)",
  "code": "VLDC2_KMA",
  "chapter_scheme": "KMA_A2_4CH",
  "chapters": [
    {
      "id": 1,
      "title": "Chương 1: Giao thoa ánh sáng",
      "summary": "Điều kiện giao thoa sóng kết hợp. Thí nghiệm khe Young, nguồn S dịch chuyển, đặt bản mỏng trước khe. Giao thoa do nêm không khí và vân tròn Newton (ánh sáng phản xạ / truyền qua). Giao thoa kế Michelson.",
      "core_formulas": [
        {
          "name": "Hiệu quang lộ khe Young",
          "formula": "$\\Delta L = L_2 - L_1 = \\frac{ax}{D}$",
          "desc": "Trong đó $a$ là khoảng cách giữa hai khe, $D$ là khoảng cách từ hai khe tới màn quan sát, $x$ là tọa độ điểm trên màn."
        },
        {
          "name": "Vị trí vân sáng & vân tối",
          "formula": "$x_s = k \\frac{\\lambda D}{a} = ki;\\quad x_t = (k + 0{,}5)\\frac{\\lambda D}{a} = (k + 0{,}5)i$",
          "desc": "$k$ là bậc giao thoa ($k \\in \\mathbb{Z}$). $k = 0$ là vân sáng trung tâm."
        },
        {
          "name": "Khoảng vân giao thoa",
          "formula": "$i = \\frac{\\lambda D}{a};\\quad i_n = \\frac{i}{n} = \\frac{\\lambda D}{na}$",
          "desc": "Khoảng cách giữa hai vân sáng hoặc hai vân tối liên tiếp. Nhúng vào môi trường chiết suất $n$, khoảng vân giảm $n$ lần."
        },
        {
          "name": "Độ dịch vân khi đặt bản mỏng",
          "formula": "$\\Delta x = \\frac{D(n - 1)e}{a} = \\frac{(n - 1)e}{\\lambda} i$",
          "desc": "Đặt bản mỏng bề dày $e$, chiết suất $n$ trước một khe. Hệ vân dịch về phía khe có bản mỏng. Khi dịch $k$ khoảng vân: $(n - 1)e = k\\lambda$."
        },
        {
          "name": "Độ dịch vân khi dịch nguồn S",
          "formula": "$|\\Delta x| = \\frac{D |y_0|}{d}$",
          "desc": "Nguồn $S$ dịch chuyển đoạn $y_0$ vuông góc trục đối xứng, khoảng cách nguồn đến khe là $d$. Hệ vân dịch NGƯỢC CHIỀU với chiều dịch chuyển của nguồn."
        },
        {
          "name": "Giao thoa nêm không khí",
          "formula": "$i = \\frac{\\lambda}{2\\alpha n};\\quad x_k = \\frac{k\\lambda}{2\\alpha n};\\quad d_k = \\frac{k\\lambda}{2n}$",
          "desc": "$\\alpha$ là góc nghiêng của nêm (rad). Cạnh nêm ($d = 0$) luôn là VÂN TỐI do phản xạ trên môi trường chiết quang hơn bị mất nửa bước sóng (cộng $\\lambda/2$)."
        },
        {
          "name": "Vân tròn Newton (ánh sáng phản xạ)",
          "formula": "$r_t = \\sqrt{\\frac{k R \\lambda}{n}};\\quad r_s = \\sqrt{\\frac{(k - 0{,}5)R\\lambda}{n}}$",
          "desc": "$R$ là bán kính cong thấu kính phẳng - lồi. Tâm hệ vân phản xạ ($k = 0$) luôn là ĐIỂM TỐI. Ánh sáng truyền qua thì tâm là điểm sáng."
        }
      ],
      "magic_keywords": [
        {
          "kw": "Nguồn S dịch chuyển y0",
          "meaning": "Hệ vân dịch NGƯỢC CHIỀU một đoạn: Δx = (D/d)*y0"
        },
        {
          "kw": "Bản mỏng đặt trước khe",
          "meaning": "Hệ vân dịch VỀ PHÍA KHE CÓ BẢN: (n - 1)e = k*λ"
        },
        {
          "kw": "Cạnh nêm không khí (d = 0)",
          "meaning": "Luôn là VÂN TỐI (do phản xạ đổi pha π tương đương mất λ/2)"
        },
        {
          "kw": "Tâm vân tròn Newton phản xạ",
          "meaning": "Luôn là ĐIỂM TỐI (k = 0, r = 0)"
        },
        {
          "kw": "Nhúng hệ vào chất lỏng n",
          "meaning": "Bước sóng giảm n lần: λ' = λ/n => khoảng vân i' = i/n, bán kính vân r' = r/√n"
        },
        {
          "kw": "Giao thoa kế Michelson",
          "meaning": "Gương dịch chuyển L: 2*L = m*λ. Ống khí dài l: 2*(n - 1)*l = m*λ"
        }
      ],
      "problem_types": [
        {
          "type": "Dạng 1: Hệ khe Young cơ bản & thay đổi môi trường",
          "method": "Tính khoảng vân i = λD/a. Vị trí vân sáng xs = ki, vân tối xt = (k + 0.5)i. Khoảng cách giữa 2 vân cùng phía: |k1 - k2|i; khác phía: (k1 + k2)i. Khi nhúng vào chất lỏng chiết suất n thì i' = i/n.",
          "tips": "Bấm Casio: i = (λ * D) / a, chú ý đổi hết về cùng đơn vị (thường là mm: λ tính theo μm, D tính theo m, a tính theo mm thì i ra mm)."
        },
        {
          "type": "Dạng 2: Nguồn S dịch chuyển và bản mỏng chắn khe",
          "method": "Nguồn dịch y0 vuông góc trục: vân dịch ngược chiều đoạn Δx = (D/d)*y0. Bản mỏng bề dày e, chiết suất n trước khe: vân dịch về phía khe đó đoạn Δx = (n-1)eD/a. Dịch k vân thì (n-1)e = kλ.",
          "tips": "Mẹo trắc nghiệm: 'Nguồn dịch LÊN thì vân dịch XUỐNG'. 'Bản mỏng ở khe NÀO thì vân dịch về khe ĐÓ'. Tính nhanh bề dày: e = k*λ / (n - 1)."
        },
        {
          "type": "Dạng 3: Nêm không khí & màng mỏng nêm",
          "method": "Góc nghiêng α (rad) = h / L. Khoảng vân nêm i = λ / (2α*n). Vị trí vân tối thứ k: xk = k*i. Cạnh nêm (x = 0) là vân tối. Vân tối trùng nhau: k1*λ1 = k2*λ2.",
          "tips": "Nhớ nhanh: Giữa N vân sáng (hoặc tối) liên tiếp có đúng (N - 1) khoảng vân i. Góc nghiêng α = λ / (2*i)."
        },
        {
          "type": "Dạng 4: Vân tròn Newton",
          "method": "Phản xạ: Vân tối rk = √(k*R*λ), vân sáng rs = √((k - 0.5)*R*λ). Hiệu bán kính bình phương: r_{k+m}^2 - r_k^2 = m*R*λ.",
          "tips": "Bấm nhanh R hoặc λ: λ = (r_{k+1}^2 - r_k^2) / R. Tâm phản xạ luôn TỐI!"
        },
        {
          "type": "Dạng 5: Giao thoa kế Michelson",
          "method": "Khi gương dịch chuyển đoạn L, hiệu quang lộ thay đổi 2L: 2L = m*λ (m là số vân dịch qua tâm kính ngắm). Đo chiết suất chất khí: 2*(n - 1)*l = m*λ.",
          "tips": "Công thức giải nhanh chiết suất khí: n = 1 + (m * λ) / (2 * l)."
        }
      ]
    },
    {
      "id": 2,
      "title": "Chương 2: Nhiễu xạ ánh sáng",
      "summary": "Nguyên lý Huygens - Fresnel. Phương pháp đới cầu Fresnel, nhiễu xạ qua lỗ tròn và đĩa tròn (điểm sáng Arago). Nhiễu xạ Fraunhofer qua một khe hẹp và qua cách tử phẳng. Nhiễu xạ tia X mạng tinh thể Bragg. Hiện tượng phân cực ánh sáng (định luật Malus và định luật Brewster).",
      "core_formulas": [
        {
          "name": "Bán kính đới cầu Fresnel thứ k",
          "formula": "$r_k = \\sqrt{\\frac{k a b \\lambda}{a + b}};\\quad r_k = \\sqrt{k b \\lambda}\\text{ (sóng phẳng)}$",
          "desc": "$a$ là khoảng cách nguồn cầu đến mặt sóng, $b$ là khoảng cách từ mặt sóng đến điểm quan sát $M$."
        },
        {
          "name": "Diện tích đới cầu Fresnel",
          "formula": "$\\Delta S \\approx \\frac{\\pi a b \\lambda}{a + b}$",
          "desc": "Diện tích các đới cầu xấp xỉ bằng nhau và không phụ thuộc vào số thứ tự đới $k$."
        },
        {
          "name": "Nhiễu xạ qua lỗ tròn",
          "formula": "$m = \\frac{R_0^2(a + b)}{a b \\lambda}$",
          "desc": "$m$ là số đới cầu mở ra. $m$ LẺ: tâm sáng cực đại ($I \\approx 4I_0$ khi $m = 1$). $m$ CHẴN: tâm tối ($I \\approx 0$ khi $m = 2$)."
        },
        {
          "name": "Nhiễu xạ qua đĩa tròn (Điểm Arago)",
          "formula": "$A_M \\approx \\frac{A_{k+1}}{2} > 0 \\implies I_M > 0\\text{ (Tâm luôn sáng)}$",
          "desc": "Đĩa chắn $k$ đới đầu; các đới ngoài mép đĩa vẫn truyền tới và giao thoa tăng cường tại trục: $A_M \\approx A_{k+1}/2 > 0$."
        },
        {
          "name": "Nhiễu xạ Fraunhofer qua 1 khe hẹp",
          "formula": "$b\\sin\\varphi = \\pm k\\lambda\\text{ (cực tiểu)};\\quad \\Delta x_0 = \\frac{2\\lambda f}{b}\\text{ (bề rộng cực đại giữa)}$",
          "desc": "$b$ là bề rộng khe, $f$ là tiêu cự thấu kính. Cực đại giữa rộng gấp đôi cực đại phụ ($\\Delta x_{\\text{phụ}} = \\lambda f / b$)."
        },
        {
          "name": "Cách tử nhiễu xạ phẳng",
          "formula": "$d\\sin\\varphi = k\\lambda;\\quad d = \\frac{1}{N};\\quad N_{\\text{cđ}} = 2\\left\\lfloor\\frac{d}{\\lambda}\\right\\rfloor + 1$",
          "desc": "$d$ là chu kỳ cách tử, $N$ là số vạch trên 1 đơn vị chiều dài. Điều kiện cực đại chính: $d\\sin\\varphi = k\\lambda$ ($|k| \\le d/\\lambda$)."
        },
        {
          "name": "Định luật Malus (Maluyt)",
          "formula": "$I = I_0 \\cos^2\\alpha$",
          "desc": "$I_0$ là cường độ chùm phân cực tới kính phân tích, $\\alpha$ là góc giữa quang trục hai kính. $\\alpha = 90^\\circ \\implies I = 0$ (tắt sáng)."
        },
        {
          "name": "Định luật Brewster",
          "formula": "$\\tan i_B = \\frac{n_2}{n_1} = n_{21};\\quad i_B + r = 90^\\circ$",
          "desc": "Khi góc tới $i = i_B$, tia phản xạ phân cực thẳng hoàn toàn (vector $\\vec{E}$ vuông góc mặt phẳng tới). Tia phản xạ vuông góc tia khúc xạ."
        },
        {
          "name": "Ánh sáng tự nhiên qua kính phân cực lý tưởng",
          "formula": "$I_1 = \\frac{I_{\\text{tn}}}{2}$",
          "desc": "Ánh sáng tự nhiên qua kính phân cực thứ nhất bị giảm một nửa cường độ."
        },
        {
          "name": "Hệ 2 kính phân cực quay góc α",
          "formula": "$I = \\frac{I_{\\text{tn}}}{2}\\cos^2\\alpha$",
          "desc": "Cường độ ánh sáng thoát ra sau hệ 2 kính khi đầu vào là chùm ánh sáng tự nhiên cường độ $I_{\\text{tn}}$."
        }
      ],
      "magic_keywords": [
        {
          "kw": "Lỗ tròn mở số đới LẺ (m lẻ)",
          "meaning": "Tâm là VÂN SÁNG (m = 1 sáng gấp 4 lần khi không có màn)"
        },
        {
          "kw": "Lỗ tròn mở số đới CHẴN (m chẵn)",
          "meaning": "Tâm là VÂN TỐI (m = 2 là tối nhất, I ≈ 0)"
        },
        {
          "kw": "Đĩa tròn chắn sáng",
          "meaning": "Tâm bóng tối luôn là ĐIỂM SÁNG ARAGO (Poisson spot)"
        },
        {
          "kw": "Cực tiểu khe hẹp b",
          "meaning": "b*sin(φ) = k*λ. Bề rộng cực đại giữa: Δx0 = 2*λ*f / b"
        },
        {
          "kw": "Số cực đại cách tử",
          "meaning": "k_max = phần nguyên của d/λ; Tổng cực đại = 2*k_max + 1"
        },
        {
          "kw": "Góc Brewster iB",
          "meaning": "tan(iB) = n2/n1; Tia phản xạ vuông góc tia khúc xạ (iB + r = 90°)"
        },
        {
          "kw": "Hai kính bắt chéo (α = 90°)",
          "meaning": "Cường độ I = 0 (tắt sáng hoàn toàn)"
        }
      ],
      "problem_types": [
        {
          "type": "Dạng 1: Phương pháp đới cầu Fresnel và lỗ tròn, đĩa tròn",
          "method": "Bán kính đới thứ k: rk = √(k*a*b*λ / (a+b)) (với sóng phẳng: rk = √(k*b*λ)). Số đới mở qua lỗ: m = r^2 / r1^2. Lỗ tối nhất khi m = 2 => r = √2 * r1. Hai cực đại liên tiếp khi bán kính tăng: m1 lẻ, m2 = m1 + 2.",
          "tips": "Tỷ số bán kính qua lỗ tròn: r2/r1 = √(m2/m1). Bấm Casio lập tỷ lệ tìm k cực nhanh!"
        },
        {
          "type": "Dạng 2: Nhiễu xạ Fraunhofer qua một khe hẹp",
          "method": "Cực tiểu: b*sin(φ) = k*λ (k = ±1, ±2...). Vị trí cực tiểu trên màn tiêu cự f: y_k = k*λ*f / b. Bề rộng cực đại giữa: Δy0 = 2*λ*f / b. Chiếu xiên góc α: b*(sin α ± sin φ) = k*λ.",
          "tips": "Nhớ: Bề rộng cực đại giữa RỘNG GẤP ĐÔI bề rộng cực đại phụ!"
        },
        {
          "type": "Dạng 3: Cách tử nhiễu xạ phẳng & quang phổ",
          "method": "Chu kỳ d = 1/N. Cực đại chính: d*sin(φ) = k*λ. Bậc cực đại tối đa: k_max = [d/λ]. Trùng vạch quang phổ: k1*λ1 = k2*λ2. Bề rộng quang phổ bậc k: Δl = k*f*(λ_đỏ - λ_tím) / d.",
          "tips": "Cách đổi nhanh: N vạch/mm => d = 10^-3 / N (m). Bấm máy: k_max = Int(d / λ)."
        },
        {
          "type": "Dạng 4: Phân cực ánh sáng, Định luật Malus & Brewster",
          "method": "Tự nhiên qua kính 1: I1 = Itn / 2. Qua kính 2 góc α: I = I1*cos^2(α) = (Itn/2)*cos^2(α). Hệ 3 kính: I = (Itn/2)*cos^2(α1)*cos^2(α2). Góc Brewster: tan(iB) = n2/n1.",
          "tips": "Trắc nghiệm bẫy kinh điển: Nếu đầu vào là ÁNH SÁNG TỰ NHIÊN thì nhớ chia 2 (Itn/2). Nếu đầu vào đã là ÁNH SÁNG PHÂN CỰC thì KHÔNG chia 2!"
        }
      ]
    },
    {
      "id": 3,
      "title": "Chương 3: Quang học lượng tử",
      "summary": "Bức xạ nhiệt cân bằng, vật đen tuyệt đối, định luật Stefan-Boltzmann, định luật dịch chuyển Wien. Thuyết lượng tử Planck, thuyết photon Einstein, hiện tượng quang điện ngoài và hiệu ứng tán xạ Compton.",
      "core_formulas": [
        {
          "name": "Định luật Stefan - Boltzmann",
          "formula": "$R_T = \\sigma T^4;\\quad P = S \\sigma T^4$",
          "desc": "Năng suất phát xạ toàn phần của vật đen tuyệt đối tỉ lệ với $T^4$. Hằng số $\\sigma = 5{,}67 \\times 10^{-8}\\,\\mathrm{W/(m^2\\cdot K^4)}$. Vật không đen có thêm hệ số hấp thụ $\\alpha_T < 1$."
        },
        {
          "name": "Định luật dịch chuyển Wien",
          "formula": "$\\lambda_{\\max} T = b$",
          "desc": "Bước sóng bức xạ cực đại tỉ lệ nghịch với nhiệt độ tuyệt đối. Hằng số Wien $b = 2{,}898 \\times 10^{-3}\\,\\mathrm{m\\cdot K}$."
        },
        {
          "name": "Năng lượng & Động lượng photon",
          "formula": "$\\varepsilon = hf = \\frac{hc}{\\lambda};\\quad p = \\frac{h}{\\lambda} = \\frac{\\varepsilon}{c}$",
          "desc": "Hằng số Planck $h = 6{,}625 \\times 10^{-34}\\,\\mathrm{J\\cdot s}$, $c = 3 \\times 10^8\\,\\mathrm{m/s}$. $1\\,\\mathrm{eV} = 1{,}6 \\times 10^{-19}\\,\\mathrm{J}$."
        },
        {
          "name": "Phương trình quang điện Einstein",
          "formula": "$hf = \\frac{hc}{\\lambda} = A + \\frac{1}{2}m v_{0\\max}^2 = A + e|U_h|$",
          "desc": "Công thoát $A = hc/\\lambda_0$ ($\\lambda_0$ là giới hạn quang điện). $|U_h|$ là hiệu điện thế hãm làm triệt tiêu dòng quang điện."
        },
        {
          "name": "Độ tăng bước sóng Compton",
          "formula": "$\\Delta\\lambda = \\lambda' - \\lambda = 2\\lambda_C\\sin^2\\frac{\\theta}{2} = \\lambda_C(1 - \\cos\\theta)$",
          "desc": "$\\lambda_C = \\frac{h}{m_0 c} \\approx 2{,}426 \\times 10^{-12}\\,\\mathrm{m} = 0{,}02426\\,\\text{Å}$ là bước sóng Compton của electron. $\\theta$ là góc tán xạ của photon."
        },
        {
          "name": "Động năng electron giật lùi trong Compton",
          "formula": "$K_e = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda'}\\right)$",
          "desc": "Bảo toàn năng lượng toàn phần: động năng electron giật lùi bằng năng lượng photon tới trừ năng lượng photon tán xạ. Cực đại khi $\\theta = 180^\\circ$."
        }
      ],
      "magic_keywords": [
        {
          "kw": "Nhiệt độ T tăng k lần",
          "meaning": "Năng suất phát xạ RT tăng k⁴ lần; Bước sóng đỉnh λmax giảm k lần"
        },
        {
          "kw": "Giới hạn quang điện λ0",
          "meaning": "Điều kiện quang điện: λ ≤ λ0 hoặc hf ≥ A. Bấm nhanh: λ0 = hc/A = 1.242 / A(eV) (μm)"
        },
        {
          "kw": "Hiệu điện thế hãm Uh",
          "meaning": "e*Uh = 0.5*m*v0max² = hc/λ - A. Chỉ phụ thuộc bước sóng λ và bản chất kim loại A"
        },
        {
          "kw": "Tán xạ Compton góc θ = 180°",
          "meaning": "Δλ đạt CỰC ĐẠI: Δλmax = 2*λc ≈ 0.0485 Å. Động năng electron giật lùi cực đại"
        },
        {
          "kw": "Tán xạ Compton góc θ = 90°",
          "meaning": "Δλ = λc ≈ 0.02426 Å = 2.426 pm"
        }
      ],
      "problem_types": [
        {
          "type": "Dạng 1: Bức xạ nhiệt của vật đen tuyệt đối",
          "method": "Stefan-Boltzmann: RT = σ*T^4. Công suất: P = S*RT = S*σ*T^4. Năng lượng tỏa ra trong thời gian t: Q = P*t. Định luật Wien: λmax * T = b (b = 2.898*10^-3 m*K). Tính nhiệt độ từ λmax: T = b / λmax.",
          "tips": "Bấm nhanh nhiệt độ Mặt Trời (λmax = 0.5 μm): T = 2.898*10^-3 / (0.5*10^-6) = 5796 K."
        },
        {
          "type": "Dạng 2: Hiện tượng quang điện ngoài & Điện thế cực đại",
          "method": "Phương trình Einstein: hc/λ = A + e*Uh. Vận tốc ban đầu cực đại: v0max = √(2*e*Uh / m). Quả cầu cô lập chiếu sáng: điện thế cực đại Vmax = Uh = (hc/λ - A)/e.",
          "tips": "Bấm Casio nhanh với eV: hc ≈ 1.242 eV*μm. Lấy 1.242 / λ(μm) - A(eV) = Uh (Vôn)!"
        },
        {
          "type": "Dạng 3: Hiệu ứng tán xạ Compton",
          "method": "Độ dịch bước sóng: Δλ = 0.02426 * (1 - cos θ) (Å). Bước sóng tán xạ: λ' = λ + Δλ. Động năng electron giật lùi: Ke = hc/λ - hc/λ'. Động lượng electron: pe = √(p^2 + p'^2 - 2p*p'*cos θ).",
          "tips": "Bấm Casio đặt góc DEG: Với θ = 60°: 1 - cos(60°) = 0.5 => Δλ = 0.01213 Å. Với θ = 90°: Δλ = 0.02426 Å. Với θ = 180°: Δλ = 0.04852 Å."
        }
      ]
    },
    {
      "id": 4,
      "title": "Chương 4: Cơ học lượng tử",
      "summary": "Giả thuyết sóng De Broglie. Hệ thức bất định Heisenberg. Hàm sóng Schrödinger và ý nghĩa thống kê Born. Khảo sát hạt trong giếng thế thế năng một chiều sâu vô hạn. Mẫu nguyên tử Bo, các số lượng tử n, l, ml, ms, spin và nguyên lý Pauli. Năng lượng liên kết hạt nhân và định luật phân rã phóng xạ.",
      "core_formulas": [
        {
          "name": "Bước sóng De Broglie",
          "formula": "$\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2m W_{\\text{đ}}}};\\quad \\lambda_e = \\frac{12{,}27}{\\sqrt{U}}\\,\\text{(Å)}$",
          "desc": "Với electron phi tương đối tính được gia tốc bởi hiệu điện thế $U$ (Vôn), bước sóng De Broglie tính nhanh bằng $12{,}27 / \\sqrt{U}$ (Ångström)."
        },
        {
          "name": "Hệ thức bất định Heisenberg",
          "formula": "$\\Delta x\\,\\Delta p_x \\ge \\frac{\\hbar}{2};\\quad \\Delta E\\,\\Delta t \\ge \\frac{\\hbar}{2}$",
          "desc": "$\\hbar = \\frac{h}{2\\pi} \\approx 1{,}055 \\times 10^{-34}\\,\\mathrm{J\\cdot s}$. Ràng buộc độ chính xác đồng thời giữa tọa độ - động lượng và năng lượng - thời gian."
        },
        {
          "name": "Hạt trong giếng thế 1D sâu vô hạn",
          "formula": "$E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2ma^2} = \\frac{n^2 h^2}{8ma^2} = n^2 E_1$",
          "desc": "$a$ là bề rộng giếng thế, $n = 1, 2, 3\\dots$ Năng lượng gián đoạn. Trạng thái cơ bản $n = 1$: $E_1 = h^2 / (8ma^2)$."
        },
        {
          "name": "Hàm sóng dừng trong giếng thế",
          "formula": "$\\psi_n(x) = \\sqrt{\\frac{2}{a}}\\sin\\frac{n\\pi x}{a}\\quad (0 \\le x \\le a)$",
          "desc": "Ngoài giếng ($x < 0$ hoặc $x > a$): $\\psi(x) = 0$."
        },
        {
          "name": "Xác suất tìm hạt & Điều kiện chuẩn hóa",
          "formula": "$dw = |\\psi(x)|^2 dx;\\quad w = \\int_{x_1}^{x_2}|\\psi(x)|^2 dx;\\quad \\int_{-\\infty}^{+\\infty}|\\psi|^2 dV = 1$",
          "desc": "$|\\psi(x)|^2$ là mật độ xác suất. Ở trạng thái cơ bản ($n = 1$), xác suất tìm thấy hạt đạt cực đại tại tâm giếng $x = a/2$."
        },
        {
          "name": "Mức năng lượng Hydro (Mẫu Bo)",
          "formula": "$E_n = -\\frac{13{,}6}{n^2}\\,\\mathrm{eV};\\quad r_n = n^2 r_0\\ (r_0 = 0{,}53\\,\\text{Å})$",
          "desc": "Mômen động lượng quỹ đạo: $L = \\sqrt{l(l+1)}\\hbar$. Trạng thái s ($l = 0$) thì $L = 0$."
        },
        {
          "name": "Bước sóng quang phổ Hydro",
          "formula": "$\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{m^2} - \\frac{1}{n^2}\\right)$",
          "desc": "Dãy Lyman ($m = 1$, tử ngoại); Dãy Balmer ($m = 2$, ánh sáng nhìn thấy); Dãy Paschen ($m = 3$, hồng ngoại)."
        },
        {
          "name": "Độ hụt khối & Năng lượng liên kết hạt nhân",
          "formula": "$\\Delta m = Z m_p + (A - Z)m_n - m_X;\\quad E_{\\text{lk}} = \\Delta m c^2;\\quad \\varepsilon = \\frac{E_{\\text{lk}}}{A}$",
          "desc": "$\\varepsilon = E_{\\text{lk}}/A$ là năng lượng liên kết riêng, đặc trưng cho mức độ bền vững của hạt nhân (bền nhất cỡ $A = 50 - 70$)."
        },
        {
          "name": "Định luật phân rã phóng xạ",
          "formula": "$N(t) = N_0 e^{-\\lambda t} = N_0 2^{-t/T};\\quad H(t) = \\lambda N(t)$",
          "desc": "Chu kỳ bán rã: $T = \\frac{\\ln 2}{\\lambda} \\approx \\frac{0{,}693}{\\lambda}$. Hoạt độ $H$ đo bằng Becquerel (Bq): $1\\,\\mathrm{Bq} = 1\\,\\text{phân rã/s}$."
        }
      ],
      "magic_keywords": [
        {
          "kw": "Electron gia tốc bởi U (Vôn)",
          "meaning": "Bấm nhanh Casio: λ = 12.27 / √U (Å)"
        },
        {
          "kw": "Giếng thế 1D sâu vô hạn mức n",
          "meaning": "Năng lượng En = n²*E1. Kích thích: ΔE = E2 - E1 = 3*E1; E3 - E1 = 8*E1"
        },
        {
          "kw": "Trạng thái cơ bản giếng thế (n = 1)",
          "meaning": "Xác suất tìm hạt CỰC ĐẠI tại chính giữa giếng x = a/2"
        },
        {
          "kw": "Mômen động lượng orbital (trạng thái s)",
          "meaning": "l = 0 => L = √(l(l+1))*ħ = 0"
        },
        {
          "kw": "Dãy Lyman / Balmer / Paschen",
          "meaning": "Lyman: về n=1 (Tử ngoại); Balmer: về n=2 (Khả kiến); Paschen: về n=3 (Hồng ngoại)"
        },
        {
          "kw": "Phóng xạ chu kỳ T qua thời gian t = k*T",
          "meaning": "Khối lượng còn lại: m = m0 / 2^k. Hoạt độ còn lại: H = H0 / 2^k"
        }
      ],
      "problem_types": [
        {
          "type": "Dạng 1: Giả thuyết sóng De Broglie",
          "method": "Bước sóng: λ = h/p. Vi hạt phi tương đối tính có động năng Wđ: p = √(2m*Wđ) => λ = h / √(2m*Wđ). Electron gia tốc bởi U: λ = 12.27 / √U (Å). So sánh hai hạt có cùng động năng: λ1/λ2 = √(m2/m1).",
          "tips": "Bấm nhanh electron: U = 100 V => λ = 12.27 / √100 = 1.227 Å = 1.23 Å."
        },
        {
          "type": "Dạng 2: Hệ thức bất định Heisenberg",
          "method": "Δx * Δpx ≥ ħ/2 => Δx * m * Δv ≥ ħ/2 => Δx ≥ ħ / (2m*Δv). Hệ thức năng lượng - thời gian: ΔE * Δt ≥ ħ/2 => Độ rộng vạch phổ: ΔE ≈ ħ / τ (τ là thời gian sống trung bình).",
          "tips": "Bấm Casio: ħ = 1.055*10^-34 J*s. Nếu tính độ bất định vận tốc theo %: Δv = (p%) * v."
        },
        {
          "type": "Dạng 3: Hạt trong giếng thế 1 chiều sâu vô hạn",
          "method": "Mức năng lượng: En = n^2 * h^2 / (8m*a^2). Năng lượng kích thích photon phát/thu: hf = En2 - En1. Mật độ xác suất: |ψ(x)|^2 = (2/a)*sin^2(n*π*x / a). Cực đại khi sin^2 = 1, nút xác suất (bằng 0) khi sin = 0.",
          "tips": "Mẹo nhớ: Ở mức n, có n cực đại xác suất và n - 1 điểm nút (xác suất = 0) bên trong lòng giếng."
        },
        {
          "type": "Dạng 4: Mẫu Bo, Quang phổ Hydro & Cấu trúc nguyên tử",
          "method": "Bán kính Bo: rn = n^2 * r0 (r0 = 0.53 Å). Mức năng lượng: En = -13.6 / n^2 (eV). Photon chuyển mức: hc/λ = En - Em = 13.6 * (1/m^2 - 1/n^2) eV. Vạch dài nhất dãy Balmer: 3 -> 2; vạch ngắn nhất: ∞ -> 2.",
          "tips": "Bấm nhanh bước sóng Hydro: λ = 1 / [ R_H * (1/m^2 - 1/n^2) ] với hằng số Rydberg R_H ≈ 1.097*10^7 m^-1."
        },
        {
          "type": "Dạng 5: Hạt nhân nguyên tử & Phóng xạ",
          "method": "Độ hụt khối: Δm = Z*mp + (A - Z)*mn - mX. Năng lượng liên kết: Elk = Δm * 931.5 MeV. Năng lượng liên kết riêng: ε = Elk / A. Định luật phân rã: m(t) = m0 * 2^(-t/T). Hoạt độ: H(t) = H0 * 2^(-t/T) = λ*N.",
          "tips": "Mẹo tính nhẩm số chu kỳ: t = 3T => còn lại 1/2^3 = 1/8 lượng ban đầu (đã phân rã 7/8)."
        }
      ]
    }
  ],
  "casio_handbook": [
    {
      "title": "Bấm Hằng Số Vật Lý (CONST) trên Casio fx-580VNX",
      "steps": "Bấm [SHIFT] -> [7] (CONST) -> Chọn danh mục:\n- Universal: h = 6.626*10⁻³⁴ [1], c = 2.998*10⁸ [2]\n- Electromagnetic: e = 1.602*10⁻¹⁹ [1]\n- Atomic & Nuclear: me = 9.109*10⁻³¹ [1], mp = 1.673*10⁻²⁷ [2], mn = 1.675*10⁻²⁷ [3]\n- Physico-Chem: k = 1.381*10⁻²³ [1], σ = 5.670*10⁻⁸ [3]"
    },
    {
      "title": "Chuyển Đổi Đơn Vị (CONV) trên fx-580VNX",
      "steps": "Bấm [SHIFT] -> [8] (CONV) -> Chọn nhóm:\n- Length: Ångström (Å) sang mét (m)\n- Energy: Joule (J) sang electron-Volt (eV): Bấm giá trị J chia cho [SHIFT 7 2 1] (e) -> ra eV!"
    },
    {
      "title": "Mẹo Tính Nhanh Bước Sóng De Broglie",
      "steps": "Electron gia tốc qua hiệu điện thế U: Gõ 12.27 / √(U) -> Kết quả ngay đơn vị Ångström (1 Å = 10⁻¹⁰ m)."
    },
    {
      "title": "Mẹo Tính Tán Xạ Compton",
      "steps": "Δλ = 0.02426 * (1 - cos(θ)) (Å). Bấm máy đặt góc DEG (Độ). Góc 60°: cos = 0.5 -> Δλ = 0.01213 Å. Góc 90°: Δλ = 0.02426 Å. Góc 180°: Δλ = 0.04852 Å."
    },
    {
      "title": "Mẹo Tính Giao Thoa Khe Young & Nêm Không Khí",
      "steps": "Khoảng vân: i = (λ * D) / a. Bấm Casio giữ nguyên: λ (μm), D (m), a (mm) -> i ra ngay đơn vị mm mà không cần đổi số mũ 10^-6!"
    }
  ]
}
;
