package com.bac.config;

import com.bac.entity.*;
import com.bac.enums.Role;
import com.bac.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.*;

@Component
@RequiredArgsConstructor
public class SeedDataRunner implements CommandLineRunner {
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PriceHistoryRepository priceHistoryRepository;
    private final PasswordEncoder encoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() > 0) {
            System.out.println("MongoDB Atlas já contém dados populados. Pulando Seeding.");
            return;
        }

        System.out.println("🌱 Banco Atlas vazio! Iniciando seeding com produtos reais por supermercado...");

        // ── Usuários ──────────────────────────────────────────────────────────
        userRepository.save(User.builder().name("Admin BAC").email("admin@bac.com")
                .password(encoder.encode("admin123")).role(Role.ROLE_ADMIN).active(true).createdAt(LocalDateTime.now()).build());
        userRepository.save(User.builder().name("Consumidor Real").email("user@gmail.com")
                .password(encoder.encode("user123")).role(Role.ROLE_USER).active(true).createdAt(LocalDateTime.now()).build());

        // ── Supermercados ─────────────────────────────────────────────────────
        List<User> markets = new ArrayList<>();
        String[] marketNames = {"Savegnago", "Tonin", "Assaí", "Atacadão", "Carrefour"};
        String[] cnpjs = {"12345678000101", "12345678000102", "12345678000103", "12345678000104", "12345678000105"};
        for (int i = 0; i < marketNames.length; i++) {
            User m = User.builder()
                    .name(marketNames[i]).email(marketNames[i].toLowerCase() + "@market.com")
                    .password(encoder.encode("market123")).role(Role.ROLE_MARKET).active(true)
                    .cnpj(cnpjs[i]).phone("16999858806").address("Região Urbana Central, Nº " + (100 * (i + 1)))
                    .createdAt(LocalDateTime.now()).build();
            markets.add(userRepository.save(m));
        }

        // ── Categorias ────────────────────────────────────────────────────────
        String[] catNames = {"Mercearia", "Laticínios", "Padaria", "Hortifruti", "Açougue", "Bebidas", "Limpeza", "Higiene", "Pet", "Congelados"};
        Map<String, Category> catMap = new HashMap<>();
        for (String cName : catNames) {
            catMap.put(cName, categoryRepository.save(Category.builder().name(cName).build()));
        }

        // ── Imagens por categoria ─────────────────────────────────────────────
        Map<String, String> catImages = new HashMap<>();
        catImages.put("Mercearia",  "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400");
        catImages.put("Laticínios", "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400");
        catImages.put("Padaria",    "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400");
        catImages.put("Hortifruti", "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400");
        catImages.put("Açougue",    "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400");
        catImages.put("Bebidas",    "https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=400");
        catImages.put("Limpeza",    "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400");
        catImages.put("Higiene",    "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400");
        catImages.put("Pet",        "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400");
        catImages.put("Congelados", "https://images.unsplash.com/photo-1624811533744-f85d5325b49c?w=400");

        // ── Produtos por categoria (nome, preço base) ─────────────────────────
        Map<String, List<Object[]>> blueprints = new LinkedHashMap<>();

        blueprints.put("Mercearia", List.of(
                new Object[]{"Arroz Tio João Tipo 1 5kg", 28.50},
                new Object[]{"Arroz Camil Integral 5kg", 27.90},
                new Object[]{"Arroz Prato Fino 5kg", 31.20},
                new Object[]{"Feijão Carioca Kicaldo 1kg", 6.80},
                new Object[]{"Feijão Preto Camil 1kg", 7.40},
                new Object[]{"Macarrão Renata Espaguete 500g", 4.20},
                new Object[]{"Açúcar União Refinado 1kg", 5.10},
                new Object[]{"Sal Cisne Refinado 1kg", 3.20},
                new Object[]{"Farinha de Trigo Dona Benta 1kg", 5.80},
                new Object[]{"Óleo de Soja Liza 900ml", 6.20},
                new Object[]{"Café Pilão Tradicional 500g", 16.90},
                new Object[]{"Molho de Tomate Pomarola 300g", 3.40}
        ));

        blueprints.put("Laticínios", List.of(
                new Object[]{"Leite Italac Integral 1L", 4.80},
                new Object[]{"Leite Piracanjuba Semidesnatado 1L", 5.10},
                new Object[]{"Manteiga Aviação com Sal 200g", 11.50},
                new Object[]{"Requeijão Cremoso Vigor 200g", 7.80},
                new Object[]{"Queijo Mussarela Fatiado 500g", 24.00},
                new Object[]{"Iogurte Grego Vigor Tradicional 400g", 6.50},
                new Object[]{"Creme de Leite Nestlé 200g", 3.90},
                new Object[]{"Leite Condensado Moça 395g", 6.20}
        ));

        blueprints.put("Bebidas", List.of(
                new Object[]{"Coca-Cola Original 2L", 11.50},
                new Object[]{"Guaraná Antarctica 2L", 8.90},
                new Object[]{"Suco Del Valle Uva 1L", 6.90},
                new Object[]{"Cerveja Heineken Long Neck 330ml", 6.20},
                new Object[]{"Cerveja Skol Latão 473ml", 4.10},
                new Object[]{"Água Mineral Crystal Sem Gás 500ml", 2.20},
                new Object[]{"Refrigerante Fanta Laranja 2L", 8.50}
        ));

        blueprints.put("Açougue", List.of(
                new Object[]{"Picanha Bovina Resfriada kg", 69.90},
                new Object[]{"Alcatra Bovina kg", 42.50},
                new Object[]{"Acém Bovino Moído kg", 28.90},
                new Object[]{"Filé de Peito de Frango Sadia 1kg", 18.90},
                new Object[]{"Linguiça Toscana Perdigão kg", 21.90}
        ));

        blueprints.put("Hortifruti", List.of(
                new Object[]{"Banana Prata kg", 6.50},
                new Object[]{"Tomate Italiano kg", 8.90},
                new Object[]{"Cebola Nacional kg", 5.20},
                new Object[]{"Batata Lavada kg", 6.40},
                new Object[]{"Maçã Gala Fuji kg", 9.80},
                new Object[]{"Laranja Pera kg", 4.90},
                new Object[]{"Cenoura kg", 4.20}
        ));

        blueprints.put("Limpeza", List.of(
                new Object[]{"Lava Roupas em Pó OMO Protetor 1.6kg", 24.90},
                new Object[]{"Detergente Líquido Ypê Neutro 500ml", 2.40},
                new Object[]{"Desinfetante Pinho Sol Original 1L", 9.80},
                new Object[]{"Amaciante Concentrado Downy Brisa 500ml", 14.50},
                new Object[]{"Água Sanitária Ypê 2L", 6.90},
                new Object[]{"Esponja de Aço Bombril 8un", 3.50}
        ));

        blueprints.put("Higiene", List.of(
                new Object[]{"Creme Dental Colgate Total 12 90g", 6.50},
                new Object[]{"Sabonete Dove Hidratação 90g", 3.90},
                new Object[]{"Shampoo Pantene Restauração 400ml", 19.90},
                new Object[]{"Papel Higiênico Neve Folha Dupla 12un", 18.50},
                new Object[]{"Desodorante Rexona Men 150ml", 14.90}
        ));

        blueprints.put("Padaria", List.of(
                new Object[]{"Pão de Forma Visconti Tradicional 500g", 6.90},
                new Object[]{"Bisnaguinha Panco 300g", 7.50},
                new Object[]{"Pão Francês kg", 14.90},
                new Object[]{"Bolo Pullman Chocolate 250g", 8.90}
        ));

        blueprints.put("Pet", List.of(
                new Object[]{"Ração Pedigree Adulto Raças Médias 1kg", 17.90},
                new Object[]{"Ração Whiskas Gatos Adultos 1kg", 19.50},
                new Object[]{"Sachê Dog Chow Carne 100g", 3.20},
                new Object[]{"Areia Higiênica Pipicat 4kg", 24.90}
        ));

        blueprints.put("Congelados", List.of(
                new Object[]{"Lasanha à Bolonhesa Sadia 600g", 13.90},
                new Object[]{"Batata Frita Congelada McCain 720g", 19.80},
                new Object[]{"Pão de Queijo Forno de Minas 400g", 12.50},
                new Object[]{"Pizza Sadia Mussarela 460g", 22.90},
                new Object[]{"Hambúrguer Bovino Seara 672g", 28.90}
        ));

        // ── Gerar produtos com variação de preço por mercado + histórico ──────
        Random random = new Random();
        for (Map.Entry<String, List<Object[]>> entry : blueprints.entrySet()) {
            Category cat = catMap.get(entry.getKey());
            String img = catImages.getOrDefault(entry.getKey(), "https://placehold.co/400x300?text=Produto");

            for (Object[] blueprint : entry.getValue()) {
                String baseName = (String) blueprint[0];
                double basePrice = (double) blueprint[1];

                for (User market : markets) {
                    // variação de preço realista: -12% a +12%
                    double factor = 0.88 + (0.24 * random.nextDouble());
                    BigDecimal finalPrice = BigDecimal.valueOf(basePrice * factor).setScale(2, RoundingMode.HALF_UP);

                    Product p = Product.builder()
                            .name(baseName)
                            .description("Produto disponível no " + market.getName() + " – preço monitorado pelo BAC.")
                            .imageUrl(img)
                            .categoryId(cat.getId())
                            .supermarketId(market.getId())
                            .supermarketName(market.getName())
                            .price(finalPrice)
                            .stock(40 + random.nextInt(120))
                            .active(true)
                            .updatedAt(LocalDateTime.now())
                            .build();
                    productRepository.save(p);

                    // histórico simulado: preço era ligeiramente maior no passado
                    BigDecimal oldPrice = finalPrice.multiply(
                            BigDecimal.valueOf(1.02 + (0.12 * random.nextDouble()))
                    ).setScale(2, RoundingMode.HALF_UP);

                    priceHistoryRepository.save(PriceHistory.builder()
                            .productId(p.getId())
                            .oldPrice(oldPrice)
                            .newPrice(finalPrice)
                            .changedAt(LocalDateTime.now().minusDays(3 + random.nextInt(20)))
                            .build());
                }
            }
        }

        System.out.println("✅ Seeding finalizado! Categorias, produtos e histórico de preços gerados no Atlas.");
        System.out.println("   Admin: admin@bac.com / admin123");
        System.out.println("   User:  user@gmail.com / user123");
        System.out.println("   Mercados: savegnago@market.com ... / market123");
    }
}
