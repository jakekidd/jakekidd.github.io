import{n as y,p as z,c as j,s as U}from"./field-500.BkBl5zKU.js";const c={parproof:["P",1868],squaring:["P",1882],doubling:["P",1837],trisect:["P",1837],piratio:["P",1761],zeno:["P",1821],infinite:["A",null],isoperim:["P",1879],slices:["P",1821],sqrt:["P",1829],cuberoot:["P",1e3],systems:["P",1810],kuttaka:["P",1624],remainder:["P",1801]};for(const e in c)if(!y.some(r=>r.id===e))throw new Error(`field: SINCE restates "${e}", which is not in the first slice`);const P=y.map(e=>c[e.id]?{...e,status:c[e.id][0],proved:c[e.id][1]}:e),v=z(`
# 500 to 1500
zero_num              | zero as a number, with rules for arithmetic      | 628   | A | zero, negative                               |                                          |
neg_rules             | rules for arithmetic with negative numbers       | 628   | A | negative                                     | mul                                      |
e2_divzero            | what is a number divided by zero?                | 628   | A | zero_num                                     | div                                      |
e2_negroot            | a negative number has no square root (Mahavira)  | 850   | P | neg_rules, sqrt                              |                                          |
pell                  | Pell's equation                                  | 628   | A | sqrt, kuttaka                                |                                          |
e2_bhavana            | two solutions combine into a third (Brahmagupta) | 628   | P | pell                                         | mul                                      |
e2_chakravala         | chakravala: a cyclic method for Pell's equation  | 1150  | P | e2_bhavana, kuttaka                          |                                          | 1929
e2_cyclicquad         | area of a four-sided figure drawn in a circle    | 628   | P | heron                                        |                                          | 1530
e2_interp             | filling gaps in a table using second differences | 600   | P | proportion                                   |                                          |
e2_sinediff           | the sine changes at the rate of the cosine       | 1150  | P | sine, e2_interp                              | limit                                    |
trig_series           | series for sine, cosine and arctangent (Madhava) | 1400  | P | e2_sinediff, sumn                            | limit, e3_kerala_sums                    | 1530
e2_madhava_pi         | pi as an endless sum of fractions (Madhava)      | 1400  | P | trig_series                                  |                                          | 1530
combinations          | counting permutations and combinations           | 850   | P | arrange                                      | mul, induction                           | 1321
e2_nextperm           | listing every arrangement in order (Narayana)    | 1356  | P | combinations                                 |                                          |
e2_knight             | the knight's tour of the chessboard              | 840   | P | arrange                                      |                                          |
algebra               | algebra: solving equations by balancing          | 820   | A | quadratic, linear                            | area                                     |
hindu_arabic          | Hindu-Arabic numerals spread west                | 825   | A | base10, zero_num                             |                                          |
e2_freq               | breaking a cipher by counting letters (al-Kindi) | 850   | A | count                                        | proportion                               |
e2_thabit             | a rule for amicable pairs (Thabit, Fermat)       | 880   | P | amicable, perfect                            | primes                                   |
e2_farisi             | every whole number is a product of primes        | 1300  | P | euclidlem, e2_thabit                         |                                          |
e2_irrnum             | irrational quantities treated as numbers         | 900   | A | algebra, incommens                           |                                          |
e2_polys              | adding and multiplying polynomials (al-Karaji)   | 1000  | A | e2_irrnum, diophant                          |                                          |
induction             | proof by induction                               | 1000  | A | deduction, sumn                              |                                          |
binomial              | binomial theorem for whole powers                | 1000  | P | e2_polys                                     | induction                                |
pascal_triangle       | Pascal's triangle                                | 1050  | A | binomial, cuberoot                           | combinations                             |
e2_exponents          | powers multiply by adding exponents (al-Samawal) | 1150  | P | e2_polys, neg_rules                          |                                          |
cubic_conics          | cubic equations solved with conic sections       | 1070  | P | conics, algebra                              |                                          |
e2_cubicq             | is there a formula for the cubic?                | 1070  | P | cubic_conics                                 | cubic                                    | 1545
e2_sharaf             | a cubic's highest point decides if it has a root | 1200  | P | cubic_conics                                 |                                          |
e2_khayyam            | a quadrilateral to test the parallel postulate   | 1077  | A | parproof                                     |                                          |
e2_congruent          | the congruent number problem (triangle areas)    | 972   | U | triples, diophant                            | bsd                                      |
e2_twocubes           | two cubes never add up to a cube                 | 990   | P | triples, diophant                            | e3_descent                               | 1770
e2_wilson             | Wilson's theorem on primes and factorials        | 1000  | P | primes, remainder                            |                                          | 1771
e2_evenperfect        | is every even perfect number of Euclid's form?   | 1000  | P | perfect                                      |                                          | 1747
e2_magicbuild         | ways to build a magic square of any size         | 983   | P | magic                                        |                                          |
trig_functions        | the six trigonometric functions                  | 950   | A | sine                                         | similar                                  |
law_sines             | law of sines                                     | 1000  | P | trig_functions, spherical                    |                                          |
e2_triangles          | trigonometry on its own: solving any triangle    | 1260  | P | law_sines                                    |                                          |
e2_tusi_couple        | a straight line from two rolling circles (Tusi)  | 1247  | P | circle                                       | thales                                   |
e2_fourth             | sums of fourth powers (Ibn al-Haytham)           | 1020  | P | sumn, exhaustion                             | induction                                |
e2_refraction         | the sine law for bending light (Ibn Sahl, Snell) | 984   | A | sine, conics                                 |                                          |
e2_optics             | sight as straight rays entering the eye          | 1021  | A | e2_refraction                                | angle                                    |
e2_alhazen            | Alhazen's problem: the bounce off a round mirror | 1021  | P | e2_optics, conics                            |                                          |
e2_pi16               | pi to sixteen places (al-Kashi)                  | 1424  | P | pibounds                                     | base60                                   |
decimal_fractions     | decimal fractions                                | 1427  | A | hindu_arabic, base60                         | frac                                     |
e2_iter               | solving an equation by feeding answers back in   | 1429  | P | trisect, sine                                |                                          |
e2_wang               | cubic equations solved in numbers (China)        | 626   | P | cuberoot, volume                             |                                          |
e2_horner             | Horner's method: roots found digit by digit      | 1247  | P | e2_wang, pascal_triangle                     |                                          |
e2_tianyuan           | the celestial unknown: equations as rod columns  | 1248  | A | abacus, e2_wang                              | negative, e2_horner                      |
e2_siyuan             | four unknowns eliminated one by one (Zhu Shijie) | 1303  | P | e2_tianyuan, systems                         |                                          |
crt                   | Chinese remainder theorem, general method        | 1247  | P | remainder                                    | gcd                                      | 1801
e2_piles              | summing stacked piles (Shen Kuo)                 | 1088  | P | sumn, volume                                 |                                          |
e2_zhu_diff           | filling gaps in a table with higher differences  | 1303  | P | e2_interp, e2_piles                          | pascal_triangle                          |
e2_go                 | how many positions can a Go board take?          | 1088  | P | mul                                          |                                          | 2016
e2_infsizes           | can one infinity be bigger than another?         | 529   | P | infinite                                     | uncountable                              | 1874
fibonacci             | Fibonacci numbers                                | 1202  | A | arrange, hindu_arabic                        | add                                      |
e2_greedy             | the greedy way to split into unit fractions      | 1202  | P | unitfrac                                     |                                          | 1880
e2_fermat_tri         | no whole-sided right triangle has a square area  | 1225  | P | e2_congruent                                 | e3_descent                               | 1659
e2_dice               | counting the ways three dice can fall            | 1250  | P | mul                                          | combinations                             |
e2_points             | how to split the stakes of an unfinished game?   | 1494  | P | proportion                                   | probability, e2_dice                     | 1654
e2_llull              | reasoning by turning wheels of symbols (Llull)   | 1274  | A | logic                                        |                                          |
e2_demorgan           | not (A and B) equals not-A or not-B (Ockham)     | 1323  | P | logic                                        |                                          |
e2_bradwardine        | speed set by a ratio of ratios (Bradwardine)     | 1328  | A | proportion                                   |                                          |
e2_latitude           | speed at a single instant (Merton school)        | 1330  | A | e2_bradwardine, zeno                         |                                          |
e2_meanspeed          | the mean speed theorem (Merton rule)             | 1335  | P | e2_latitude                                  |                                          |
e2_swineshead         | 1/2 + 2/4 + 3/8 + ... adds up to 2 (Swineshead)  | 1346  | P | geoseries, e2_latitude                       |                                          |
graphing              | graphing a changing quantity (Oresme)            | 1350  | A | e2_latitude, e2_meanspeed                    | area                                     |
harmonic              | the harmonic series diverges                     | 1350  | P | e2_swineshead                                |                                          |
e2_fracexp            | powers with fraction exponents (Oresme)          | 1360  | A | e2_bradwardine                               | e2_exponents                             |
e2_levi23             | powers of 2 and 3 are never neighbors past 8, 9  | 1343  | P | proportion                                   |                                          |
e2_double             | double-entry bookkeeping                         | 1340  | A | hindu_arabic                                 |                                          |
perspective           | linear perspective                               | 1435  | A | e2_optics, similar                           |                                          |
e2_piero              | perspective proved as geometry (Piero)           | 1474  | P | perspective                                  | similar                                  |
e2_chuquet            | exponents written as raised numbers (Chuquet)    | 1484  | A | algebra, geoseries                           | e2_exponents, neg_rules                  |
e2_plusminus          | plus and minus signs                             | 1489  | A | hindu_arabic                                 | add, sub                                 |
e2_quipu              | quipu: numbers kept as knots on cords (Inca)     | 1400  | A | tally                                        |                                          |

# 1500 to 1700
cubic                 | the cubic equation solved                        | 1545  | P | algebra, e2_cubicq                           | cuberoot, sqrt                           |
quartic               | the quartic equation solved                      | 1545  | P | cubic                                        | quadratic                                |
e3_quintic_q          | is there a formula for equations of degree five? | 1545  | P | quartic                                      | abel_ruffini                             | 1824
e3_casus              | can the cubic formula avoid imaginary numbers?   | 1545  | P | cubic                                        | e2_negroot                               | 1843
complex               | complex numbers                                  | 1572  | A | e3_casus                                     | neg_rules, sqrt                          |
e3_wallis_complex     | Wallis's attempt to picture imaginary numbers    | 1685  | A | complex, coordinates                         |                                          |
e3_equals             | the equals sign (Recorde)                        | 1557  | A | algebra, e2_plusminus                        |                                          |
symbolic              | symbolic algebra: letters for quantities (Viete) | 1591  | A | algebra, unknown                             |                                          |
e3_vieta              | coefficients are sums and products of the roots  | 1615  | P | symbolic                                     |                                          |
e3_descartes_signs    | Descartes's rule of signs for counting roots     | 1637  | P | e3_vieta                                     |                                          | 1740
e3_tschirnhaus        | Tschirnhaus's substitution to simplify equations | 1683  | P | e3_quintic_q, e3_vieta                       |                                          |
e3_seki_notation      | written symbolic algebra in Japan (Seki)         | 1674  | A | e2_tianyuan                                  |                                          |
determinants          | determinants                                     | 1683  | A | systems, e3_seki_notation                    |                                          |
e3_stevin_number      | every length is a number (Stevin)                | 1585  | A | decimal_fractions, e2_irrnum                 |                                          |
cont_frac             | continued fractions                              | 1613  | A | gcd, sqrt                                    |                                          |
e3_prosth             | multiplying by adding, using a table of sines    | 1580  | P | trig_functions                               |                                          |
logarithms            | logarithms                                       | 1614  | A | e3_prosth, e2_exponents                      | decimal_fractions                        |
e3_slide_rule         | the slide rule                                   | 1622  | A | logarithms                                   |                                          |
e3_machine            | calculating machines (Schickard, Pascal)         | 1623  | A | hindu_arabic, abacus                         |                                          |
e3_faulhaber          | formulas for sums of higher powers (Faulhaber)   | 1631  | P | sumn                                         |                                          | 1834
e3_equal_temperament  | equal tuning: the 12th root of 2 (Zhu Zaiyu)     | 1584  | A | proportion, cuberoot                         |                                          |
flt                   | Fermat's last theorem                            | 1637  | P | diophant, triples                            | modularity_lifting, galois_reps, elliptic_curve | 1995
e3_descent            | proof by infinite descent (Fermat)               | 1640  | P | flt, e2_fermat_tri                           | induction                                |
e3_polygonal          | any number: a sum of 3 triangulars, 4 squares, … | 1638  | P | figurate, diophant                           | four_squares                             | 1813
fermat_little         | Fermat's little theorem                          | 1640  | P | perfect                                      | binomial                                 | 1736
two_squares           | primes that are sums of two squares              | 1640  | P | diophant, primes                             | e3_descent                               | 1749
e3_fermat_primes      | is 2 to a power of 2, plus 1, always prime?      | 1640  | P | primes                                       | fermat_little                            | 1732
mersenne              | Mersenne primes                                  | 1644  | A | perfect, fermat_little                       |                                          |
e3_mersenne_list      | was Mersenne's list of primes 2^p - 1 right?     | 1644  | P | mersenne                                     | e6_lucas_lehmer                          | 1947
e3_mersenne_inf       | are there infinitely many Mersenne primes?       | 1644  | U | mersenne                                     |                                          |
e3_amicable_inf       | are there infinitely many amicable pairs?        | 1638  | U | e2_thabit                                    |                                          |
e3_pell_solvable      | Pell's equation always has a solution            | 1657  | P | pell                                         | cont_frac                                | 1768
e3_magic880           | there are 880 four-by-four magic squares         | 1693  | P | e2_magicbuild                                |                                          |
e3_change_ringing     | bell ringing: every order by swapping neighbors  | 1668  | P | combinations                                 |                                          |
coordinates           | coordinate geometry (Descartes, Fermat)          | 1637  | A | symbolic, pappus                             | e3_stevin_number                         |
e3_kepler_conics      | points at infinity where parallels meet (Kepler) | 1604  | A | conics                                       |                                          |
projective            | projective geometry (Desargues)                  | 1639  | A | e2_piero, e3_kepler_conics                   |                                          |
e3_pascal_hexagon     | Pascal's theorem on a hexagon in a conic         | 1640  | P | projective, pappus                           |                                          |
e3_desargues          | Desargues's theorem on triangles in perspective  | 1648  | P | projective                                   |                                          |
e3_analysis_situs     | a geometry of position, not size (Leibniz)       | 1679  | A | coordinates                                  |                                          |
e3_nets               | unfolding a solid into a flat net (Dürer)        | 1525  | A | solids                                       |                                          |
e3_descartes_defect   | a solid's corner gaps add up to 720 degrees      | 1630  | P | solids, trisum                               |                                          |
kepler                | Kepler's conjecture on packing spheres           | 1611  | P | figurate, sphere                             | simplex, e8_computer_proof               | 1998
e3_kissing            | can thirteen balls touch one of the same size?   | 1694  | P | kepler                                       | e3_spherical_area                        | 1953
e3_mohr               | every construction can be done by compass alone  | 1672  | P | construct                                    |                                          |
e3_wallis_parallel    | scalable triangles imply the parallel postulate  | 1663  | P | parproof, similar                            |                                          |
e3_triangulation      | triangulation: mapping land by triangles         | 1533  | P | e2_triangles                                 |                                          |
e3_loxodrome          | a steady compass course spirals to the pole      | 1537  | P | spherical                                    |                                          |
e3_mercator           | Mercator's map: compass courses drawn straight   | 1569  | A | e3_loxodrome                                 |                                          |
e3_secant             | Mercator's spacing is a logarithm of a tangent   | 1645  | P | e3_mercator, logarithms                      | trig_functions, ftc                      | 1668
e3_spherical_area     | area of a triangle on a sphere from its angles   | 1603  | P | spherical, trisum                            |                                          |
e3_viete_pi           | pi as an endless product of square roots (Viète) | 1593  | P | pibounds                                     | sqrt                                     |
e3_wallis_product     | pi as an endless product of fractions (Wallis)   | 1655  | P | e3_power_quad                                | limit                                    |
e3_gregory_circle     | no finite formula squares the circle (Gregory)   | 1667  | P | squaring, pibounds                           | pi_transcendental                        | 1882
e3_kerala_sums        | sums of powers of 1 to n, for large n (Kerala)   | 1530  | P | trig_series, sumn                            |                                          |
e3_kepler_slices      | volumes from infinitely thin slices (Kepler)     | 1615  | P | sphere, e3_kepler_laws                       | e5a_cauchy_int                           | 1823
indivisibles          | Cavalieri's indivisibles                         | 1635  | P | e3_kepler_slices                             | e5a_cauchy_int                           | 1823
e3_cycloid_area       | the cycloid, a rolling wheel's curve: its area   | 1634  | P | e3_kepler_slices                             | indivisibles                             |
e3_power_quad         | area under the curve y = x^n (Fermat, Wallis)    | 1636  | P | indivisibles, sumn                           | limit                                    |
e3_torricelli         | an endless horn with finite volume (Torricelli)  | 1643  | P | indivisibles                                 |                                          |
galileo               | Galileo's paradox of infinite sets               | 1638  | P | e2_infsizes                                  |                                          |
e3_infinitesimal      | infinitely small quantities (infinitesimals)     | 1655  | A | indivisibles                                 |                                          |
tangents              | tangents and maxima before calculus (Fermat)     | 1636  | P | symbolic, pappus                             | limit                                    | 1821
e3_inverse_tangent    | Debeaune's problem: a curve from its tangents    | 1638  | P | tangents                                     | calculus                                 | 1684
e3_hyperbola_log      | the area under a hyperbola is a logarithm        | 1647  | P | logarithms, e3_power_quad                    |                                          |
e3_rectification      | the exact length of a curve (Neile, Wren)        | 1657  | P | e3_power_quad, tangents                      |                                          |
e3_tautochrone        | on a cycloid every slide takes the same time     | 1659  | P | e3_cycloid_area, e3_projectile               |                                          |
e3_evolutes           | how sharply a curve bends: curvature (Huygens)   | 1659  | A | e3_tautochrone, tangents                     |                                          |
binomial_series       | binomial series for any power (Newton)           | 1665  | P | binomial, e3_wallis_product                  | limit, e2_fracexp                        | 1826
calculus              | calculus (Newton, Leibniz)                       | 1666  | P | tangents, e3_power_quad, binomial_series     | limit, e3_infinitesimal                  | 1821
e3_log_series         | an endless sum for the logarithm (N. Mercator)   | 1668  | P | e3_hyperbola_log, geoseries                  | e3_power_quad                            |
power_series          | power series                                     | 1668  | A | binomial_series, e3_log_series               | limit                                    |
newton_method         | Newton's method for roots                        | 1669  | P | sqrt, power_series                           | calculus, limit                          | 1829
ftc                   | fundamental theorem of calculus                  | 1670  | P | calculus, e3_rectification                   | e5a_cauchy_int, continuity               | 1823
e3_sum_diff           | sums undo differences: telescoping (Leibniz)     | 1672  | P | pascal_triangle, figurate                    |                                          |
e3_leibniz_notation   | Leibniz's notation: dx and the integral sign     | 1675  | A | calculus, e3_sum_diff, e3_infinitesimal      |                                          |
e3_lhopital           | L'Hôpital's rule for zero divided by zero        | 1696  | P | e3_leibniz_notation                          | limit                                    | 1823
e3_kepler_laws        | Kepler's laws of planetary motion                | 1609  | A | conics                                       | e3_mean_obs                              |
e3_projectile         | a thrown object follows a parabola (Galileo)     | 1638  | P | conics, graphing                             |                                          |
e3_newton_laws        | Newton's laws of motion                          | 1687  | A | e3_projectile, e3_kepler_laws                |                                          |
e3_inverse_square     | inverse-square gravity gives Kepler's ellipses   | 1687  | P | e3_newton_laws, calculus                     | conics, e3_evolutes                      |
e3_least_time         | light takes the quickest path (Fermat)           | 1662  | A | tangents, e2_refraction                      |                                          |
e3_min_resistance     | shape of least resistance in a fluid (Newton)    | 1687  | P | calculus                                     | e3_newton_laws                           |
diff_eq               | differential equations                           | 1690  | A | calculus, e3_inverse_tangent                 | ftc                                      |
e3_catenary           | what curve does a hanging chain make? (catenary) | 1690  | P | diff_eq                                      | e3_hyperbola_log                         | 1691
e3_brachistochrone    | the curve of fastest descent is a cycloid        | 1696  | P | e3_tautochrone, e3_least_time, diff_eq       |                                          | 1697
variations            | calculus of variations                           | 1696  | A | e3_brachistochrone, e3_min_resistance        |                                          |
e3_cardano_chance     | chance as favorable cases out of all (Cardano)   | 1564  | A | e2_dice                                      | frac                                     |
probability           | probability (Pascal, Fermat)                     | 1654  | A | e2_points, pascal_triangle, combinations     | e3_cardano_chance, kolmogorov            |
expectation           | expected value                                   | 1657  | A | probability                                  |                                          |
e3_mean_obs           | averaging repeated measurements to cut error     | 1580  | A | measure, div                                 | lln                                      |
e3_graunt             | life tables from death records (Graunt)          | 1662  | A | proportion                                   |                                          |
e3_annuities          | pricing life annuities by expected value         | 1671  | A | e3_graunt, expectation                       |                                          |
e3_reasoning_calculus | reasoning as calculation: Leibniz's dream        | 1666  | A | e2_llull, symbolic, combinations             |                                          |

# 1700 to 1800
e4_latin              | Latin squares (Choi Seok-jeong, Euler)           | 1700  | A | e2_magicbuild                                | combinations                             |
binary                | binary arithmetic (Leibniz)                      | 1703  | A | base10                                       |                                          |
e4_grandi             | Grandi's series 1 - 1 + 1 - 1 + ... and its sum  | 1703  | A | geoseries                                    |                                          |
e4_derange            | derangements: nobody gets their own hat          | 1708  | P | combinations, probability                    |                                          |
e4_log_neg            | what is the logarithm of a negative number?      | 1712  | P | e3_hyperbola_log, complex                    | euler_formula                            | 1749
lln                   | law of large numbers                             | 1713  | P | probability, binomial                        |                                          |
bernoulli_numbers     | Bernoulli numbers                                | 1713  | A | e3_faulhaber, pascal_triangle                |                                          |
e4_indifference       | equal chances for cases we cannot tell apart     | 1713  | A | probability                                  |                                          |
e4_st_petersburg      | St. Petersburg paradox: an infinite expectation  | 1713  | A | expectation                                  | geoseries                                |
e4_finite_diff        | calculus of finite differences                   | 1715  | P | e2_zhu_diff, calculus                        |                                          |
taylor                | Taylor series                                    | 1715  | P | power_series, e4_finite_diff                 | limit                                    | 1823
function              | the idea of a function                           | 1718  | A | calculus, symbolic                           |                                          |
e4_fagnano            | doubling an arc of the figure-eight curve        | 1718  | P | calculus, e3_rectification                   |                                          |
e4_bezout             | Bézout's theorem: how often two curves cross     | 1720  | P | coordinates                                  | e4_resultant, fta, projective            | 1779
e4_de_moivre          | de Moivre's formula for powers of cos + i sin    | 1722  | P | complex, trig_functions                      |                                          |
e4_takebe             | series for the square of an arc (Takebe)         | 1722  | P | pizu, e3_seki_notation                       |                                          | 1737
e4_riccati            | can Riccati's equation be solved by formulas?    | 1724  | P | diff_eq                                      | e5a_liouville_elem                       | 1841
gamma                 | the gamma function                               | 1729  | A | combinations, e3_wallis_product              | calculus                                 |
generating            | generating functions                             | 1730  | A | power_series, probability                    |                                          |
stirling              | Stirling's formula for factorials                | 1730  | P | combinations, logarithms                     | bernoulli_numbers, e3_wallis_product     |
e4_catalan            | Catalan numbers (Minggatu, Euler)                | 1730  | A | power_series                                 |                                          |
e_number              | the number e                                     | 1731  | A | e3_hyperbola_log, binomial_series            |                                          |
e4_space_curves       | curves in space, by three coordinates (Clairaut) | 1731  | A | coordinates, calculus                        |                                          |
normal                | the normal curve                                 | 1733  | P | stirling, lln                                | binomial                                 |
e4_saccheri           | what follows if the parallel postulate fails     | 1733  | P | e2_khayyam, e3_wallis_parallel               | axioms                                   |
e4_buffon             | Buffon's needle: chance measured by geometry     | 1733  | P | probability, calculus                        |                                          |
e4_euler_const        | is Euler's constant a ratio of whole numbers?    | 1734  | U | harmonic, e3_log_series                      |                                          |
e4_berkeley           | is calculus built on sound reasoning? (Berkeley) | 1734  | P | calculus, e3_infinitesimal                   | limit                                    | 1821
e4_partial            | partial derivatives                              | 1734  | A | calculus, function                           |                                          |
e4_sine_product       | sine as an infinite product (Euler)              | 1735  | P | trig_series, power_series, e3_vieta          | euler_formula                            | 1743
basel                 | the sum of inverse squares (Basel problem)       | 1735  | P | harmonic, e4_sine_product                    |                                          | 1741
e4_euler_maclaurin    | Euler-Maclaurin formula: sums by integrals       | 1735  | P | bernoulli_numbers, taylor                    | ftc                                      | 1823
graphs                | graph theory (bridges of Königsberg)             | 1736  | P | e3_analysis_situs                            | evenodd                                  |
euler_product         | Euler's product linking primes to a series       | 1737  | P | basel, infprimes                             | e5a_unique_fact, geoseries               |
e4_e_irrational       | e is not a fraction (Euler)                      | 1737  | P | cont_frac, e_number                          |                                          |
e4_utility            | expected utility (D. Bernoulli)                  | 1738  | A | e4_st_petersburg, logarithms                 | expectation                              |
e4_mixed_partials     | order of partial derivatives does not matter     | 1740  | P | e4_partial                                   | continuity                               | 1873
e4_zeta3              | is there a formula for the sum of inverse cubes? | 1740  | U | basel                                        |                                          |
e4_perfect_box        | is there a box with whole sides and diagonals?   | 1740  | U | triples, diophant                            |                                          |
e4_pentagonal         | Euler's pentagonal number theorem                | 1741  | P | generating, figurate                         | partitions                               | 1750
goldbach              | Goldbach's conjecture                            | 1742  | U | primes                                       |                                          |
e4_weak_goldbach      | every odd number above 5 is a sum of 3 primes    | 1742  | P | goldbach                                     | e7a_vinogradov                           | 2013
e4_linear_ode         | solving linear differential equations (Euler)    | 1743  | P | diff_eq, e_number                            | fta, complex                             |
e4_least_action       | principle of least action                        | 1744  | A | e3_least_time, variations                    |                                          |
e4_euler_div          | sums assigned to divergent series (Euler)        | 1746  | A | e4_grandi, power_series                      |                                          |
fta                   | fundamental theorem of algebra                   | 1746  | P | complex, quartic                             | continuity                               | 1799
wave_eq               | partial differential equations (wave equation)   | 1747  | A | diff_eq, e4_partial, e3_newton_laws          |                                          |
e4_even_perfect       | every even perfect number has Euclid's form      | 1747  | P | e2_evenperfect, mersenne                     |                                          |
euler_formula         | Euler's formula linking e, i and pi              | 1748  | P | e4_de_moivre, e_number, trig_series          |                                          |
partitions            | partitions of a number                           | 1748  | A | generating                                   |                                          |
e4_arbitrary_fn       | a function may be any curve drawn freehand       | 1748  | A | function, wave_eq                            |                                          |
e4_perturbation       | perturbation theory: orbits by small corrections | 1748  | A | e3_inverse_square, diff_eq, power_series     |                                          |
e4_resultant          | eliminating an unknown from two equations        | 1748  | P | systems, determinants                        | symbolic                                 |
e4_zeta_fe            | a hidden symmetry of the zeta series (Euler)     | 1749  | P | basel, e4_euler_div                          | zeta                                     | 1859
elliptic_integrals    | elliptic integrals                               | 1750  | A | e4_fagnano                                   |                                          |
e4_cramer_rule        | Cramer's rule for simultaneous equations         | 1750  | P | determinants, systems                        |                                          |
e4_cramer_paradox     | Cramer's paradox: how many points fix a curve?   | 1750  | P | e4_bezout                                    |                                          | 1828
polyhedron            | Euler's polyhedron formula                       | 1752  | P | solids                                       | e3_spherical_area                        | 1794
e4_cauchy_riemann     | Cauchy-Riemann equations (d'Alembert, Euler)     | 1752  | P | complex, e4_partial                          |                                          |
e4_sine_q             | can any curve be a sum of sine waves?            | 1753  | P | wave_eq, e4_arbitrary_fn                     | fourier                                  | 1829
e4_dalembert_limit    | the derivative as a limit of ratios (d'Alembert) | 1754  | A | e4_berkeley                                  |                                          |
euler_lagrange        | Euler-Lagrange equation                          | 1755  | P | variations                                   | e4_partial                               |
e4_simpson_mean       | the average of many readings beats one (Simpson) | 1755  | P | e3_mean_obs, generating                      |                                          |
e4_boscovich          | fitting a line by least total error (Boscovich)  | 1757  | A | systems                                      |                                          |
e4_euler_fluid        | Euler's equations for a fluid without friction   | 1757  | A | wave_eq                                      |                                          |
surface_curvature     | curvature of surfaces                            | 1760  | A | e4_space_curves, e3_evolutes                 |                                          |
three_body            | the three-body problem                           | 1760  | P | e4_perturbation                              | e6_homoclinic                            | 1890
e4_pi_irrational      | pi is not a fraction (Lambert)                   | 1761  | P | piratio, e4_e_irrational                     |                                          |
e4_minimal            | minimal surfaces: least area inside a given rim  | 1762  | A | euler_lagrange                               |                                          |
e4_symmetric          | symmetric functions of the roots (Waring)        | 1762  | P | e3_vieta                                     |                                          |
bayes                 | Bayes's theorem                                  | 1763  | P | probability, lln                             |                                          |
totient               | Euler's totient theorem                          | 1763  | P | fermat_little                                |                                          |
e4_descriptive        | descriptive geometry (Monge)                     | 1765  | A | perspective                                  |                                          |
e4_lambert_parallel   | without parallels, angles fix a triangle's area  | 1766  | P | e4_saccheri, e3_spherical_area               |                                          |
e4_euler_method       | Euler's method: a differential equation by steps | 1768  | P | diff_eq, taylor                              | e5a_ode_exist                            | 1824
e4_lambert_transc     | are pi and e roots of no algebraic equation?     | 1768  | P | e4_pi_irrational                             | transcendental                           | 1882
e4_ratio_test         | the ratio test for convergence (d'Alembert)      | 1768  | P | geoseries, power_series                      | limit                                    |
e4_euler_diagrams     | Euler's circles for picturing logic              | 1768  | A | logic                                        |                                          |
e4_euler_powers       | Euler's conjecture on sums of like powers        | 1769  | P | flt                                          |                                          | 1966
four_squares          | every number is a sum of four squares            | 1770  | P | e3_polygonal, two_squares                    |                                          |
waring                | Waring's problem                                 | 1770  | P | four_squares                                 |                                          | 1909
root_permutations     | permuting the roots of an equation (Lagrange)    | 1770  | A | e3_tschirnhaus, e4_symmetric                 |                                          |
e4_conformal          | maps that keep angles true (Lambert, Lagrange)   | 1772  | A | e3_secant                                    | complex                                  |
e4_binary_forms       | quadratic forms sorted into classes (Lagrange)   | 1773  | P | two_squares, e3_pell_solvable                |                                          |
e4_primitive_roots    | every prime has a primitive root                 | 1773  | P | fermat_little, totient                       |                                          | 1801
e4_solar_stability    | is the solar system stable?                      | 1773  | U | e4_perturbation, three_body                  |                                          |
e4_succession         | rule of succession: will the sun rise tomorrow?  | 1774  | P | lln, e4_indifference                         | bayes                                    |
e4_map_proj           | no flat map of a sphere keeps all distances      | 1777  | P | e4_conformal                                 |                                          |
e4_idoneal            | are Euler's 65 convenient numbers the full list? | 1778  | U | two_squares                                  |                                          |
e4_lagrange_interp    | Lagrange's polynomial through given points       | 1779  | P | e4_finite_diff                               |                                          |
e4_ajima              | three touching circles in a triangle (Ajima)     | 1780  | P | e3_seki_notation                             | pyth                                     |
monge                 | Monge's problem of moving earth (transport)      | 1781  | P | surface_curvature                            | variations, e7a_kantorovich              | 1999
e4_officers           | Euler's 36 officers problem has no solution      | 1782  | P | e4_latin                                     |                                          | 1900
e4_graeco             | Euler's conjecture on paired Latin squares       | 1782  | P | e4_officers                                  |                                          | 1959
e4_legendre_poly      | Legendre polynomials                             | 1782  | A | binomial_series, e3_inverse_square           |                                          |
reciprocity           | quadratic reciprocity                            | 1783  | P | two_squares, fermat_little                   |                                          | 1796
potential             | potential theory (Laplace's equation)            | 1785  | A | e4_legendre_poly, e4_partial                 |                                          |
e4_laplace_transform  | Laplace transform                                | 1785  | A | generating, diff_eq                          |                                          |
e4_condorcet          | Condorcet's paradox: majority votes can cycle    | 1785  | P | probability, combinations                    |                                          |
lagrangian            | Lagrangian mechanics                             | 1788  | A | euler_lagrange, e4_least_action, e3_newton_laws |                                          |
e4_lagrange_mult      | Lagrange multipliers: maxima under constraints   | 1788  | P | euler_lagrange                               | e4_partial                               |
e4_prony              | tables computed by divided labor (de Prony)      | 1791  | A | e4_finite_diff, logarithms                   |                                          |
pnt                   | prime number theorem                             | 1792  | P | sieve, logarithms                            | zeta                                     | 1896
e4_gauss17            | a regular 17-sided polygon can be constructed    | 1796  | P | polygons, e4_primitive_roots                 | e4_de_moivre                             |
complex_plane         | the complex plane                                | 1797  | A | complex, coordinates                         |                                          |
e4_lagrange_alg       | can calculus rest on power series alone?         | 1797  | P | taylor, e4_berkeley                          |                                          | 1823
e4_legendre_conj      | is there a prime between consecutive squares?    | 1798  | U | pnt                                          |                                          |

# 1800 to 1870
modular_arith         | modular arithmetic (Gauss)                       | 1801  | A | totient                                      | gcd                                      |
class_number          | class numbers of quadratic forms                 | 1801  | A | e4_binary_forms, reciprocity                 | modular_arith                            |
least_squares         | method of least squares                          | 1805  | P | e4_boscovich, e4_simpson_mean                | calculus                                 | 1821
fourier               | Fourier series                                   | 1807  | P | e5a_heat, e4_sine_q                          | trig_functions                           | 1829
clt                   | central limit theorem                            | 1810  | P | normal, e4_laplace_transform                 | limit                                    | 1901
continuity            | continuity defined (Bolzano, Cauchy)             | 1817  | A | function, fta                                | limit                                    |
limit                 | limits made rigorous (Cauchy)                    | 1821  | A | e4_dalembert_limit, e4_lagrange_alg          |                                          |
abel_ruffini          | the quintic has no general formula               | 1824  | P | e5a_cauchy_perm, e3_quintic_q                | quartic                                  |
cauchy_integral       | Cauchy's integral theorem (complex analysis)     | 1825  | P | e4_cauchy_riemann, e5a_cauchy_int            | limit                                    |
abelian               | abelian integrals and functions                  | 1826  | A | elliptic_integrals                           |                                          |
elliptic_functions    | elliptic functions (Abel, Jacobi)                | 1827  | A | elliptic_integrals                           | complex                                  |
gauss_curvature       | Gaussian curvature (Theorema Egregium)           | 1827  | P | surface_curvature                            |                                          |
green_stokes          | Green's and Stokes's theorems                    | 1828  | P | potential, ftc                               |                                          |
non_euclidean         | non-Euclidean geometry                           | 1829  | A | e4_saccheri, e4_lambert_parallel             | axioms                                   |
eigenvalues           | eigenvalues and eigenvectors                     | 1829  | A | determinants, e4_solar_stability             |                                          |
group                 | groups                                           | 1832  | A | e5a_cauchy_perm                              |                                          |
galois                | Galois theory                                    | 1832  | P | abel_ruffini, group                          |                                          |
hamiltonian           | Hamilton's mechanics                             | 1834  | A | lagrangian                                   | variations                               |
l_functions           | L-functions (Dirichlet)                          | 1837  | A | euler_product, modular_arith                 |                                          |
dirichlet_primes      | primes in arithmetic progressions (Dirichlet)    | 1837  | P | l_functions, infprimes                       | class_number                             |
e5a_unique_fact       | every number factors into primes in one way      | 1801  | P | euclidlem                                    |                                          |
e5a_cyclotomy         | exactly which regular polygons are constructible | 1801  | P | e4_gauss17, modular_arith                    | root_permutations, e3_fermat_primes      | 1837
e5a_class_one         | class number one: exactly nine imaginary fields  | 1801  | P | class_number                                 |                                          | 1967
e5a_class_real        | class number one: infinitely many real fields?   | 1801  | U | class_number                                 |                                          |
e5a_cauchy_perm       | permutations multiplied, written as cycles       | 1815  | A | root_permutations                            | combinations                             |
e5a_germain           | Germain's step toward Fermat's last theorem      | 1823  | P | flt, modular_arith                           |                                          |
e5a_biquadratic       | reciprocity law for fourth powers                | 1828  | P | reciprocity                                  | e5a_gaussian_int                         | 1844
e5a_sturm             | Sturm's theorem: counting real roots exactly     | 1829  | P | e3_descartes_signs, gcd                      | continuity                               |
e5a_theta             | theta functions (Jacobi)                         | 1829  | A | elliptic_functions                           | fourier                                  |
e5a_finite_field      | finite fields (Galois)                           | 1830  | A | modular_arith                                |                                          |
e5a_peacock           | algebra as rules for symbols alone (Peacock)     | 1830  | A | symbolic, neg_rules                          |                                          |
e5a_gaussian_int      | whole numbers in the complex plane (Gauss)       | 1832  | A | e5a_biquadratic, complex_plane               | e5a_unique_fact, modular_arith           |
e5a_circle_problem    | how many grid points lie inside a circle?        | 1834  | U | circlearea, class_number                     |                                          |
e5a_pigeonhole        | the pigeonhole principle (Dirichlet)             | 1834  | P | cont_frac                                    | count                                    |
e5a_wantzel           | ruler and compass can only take square roots     | 1837  | P | doubling, trisect, e5a_cyclotomy             | coordinates                              |
e5a_hypergeom         | the hypergeometric series (Gauss)                | 1812  | A | binomial_series                              | power_series, gamma                      |
e5a_ivt               | a continuous curve cannot skip a value (Bolzano) | 1817  | P | continuity                                   | e5a_cauchy_seq                           |
e5a_cauchy_seq        | terms that crowd together must converge (Cauchy) | 1821  | P | limit                                        | reals                                    | 1872
e5a_cauchy_int        | the integral as a limit of sums (Cauchy)         | 1823  | A | limit, fourier                               | continuity                               |
e5a_ode_exist         | a differential equation has a solution (Cauchy)  | 1824  | P | e4_euler_method, e5a_cauchy_int              |                                          |
e5a_cont_sum          | an infinite sum of continuous curves can jump    | 1826  | P | limit, fourier                               |                                          |
e5a_residue           | residue theorem: integrals from special points   | 1826  | P | cauchy_integral                              |                                          |
e5a_jacobi_inv        | Jacobi's inversion problem for abelian integrals | 1832  | P | abelian, elliptic_functions                  | riemann_surface, e5a_theta               | 1857
e5a_liouville_elem    | some integrals have no elementary formula        | 1833  | P | elliptic_integrals, abel_ruffini             |                                          |
e5a_rearrange         | reordering a series can change its sum           | 1837  | P | harmonic, limit                              |                                          |
e5a_any_function      | a function is any pairing of values (Dirichlet)  | 1837  | A | e4_arbitrary_fn, fourier                     |                                          |
e5a_malfatti          | three circles that fill most of a triangle       | 1803  | P | e4_ajima                                     |                                          | 1994
e5a_lhuilier          | Euler's formula changes for solids with holes    | 1813  | P | polyhedron                                   |                                          |
e5a_poncelet_steiner  | a ruler and one circle do all a compass can      | 1822  | P | e3_mohr, projective                          |                                          | 1833
e5a_hexlet            | a necklace of six spheres always closes (Japan)  | 1822  | P | pyth                                         |                                          |
e5a_duality           | duality: points and lines trade places           | 1825  | P | projective                                   |                                          |
e5a_linking           | Gauss's integral counts how two loops link       | 1833  | P | potential, e3_analysis_situs                 |                                          |
e5a_heat              | the heat equation (Fourier)                      | 1807  | A | wave_eq                                      |                                          |
e5a_fourier_tr        | the Fourier transform: a signal as pure waves    | 1822  | A | fourier                                      |                                          |
e5a_sturm_liou        | Sturm-Liouville theory: modes of vibration       | 1836  | P | fourier, eigenvalues                         |                                          |
e5a_error_law         | errors of measurement follow the normal curve    | 1809  | A | normal, least_squares                        |                                          |
e5a_gauss_kuzmin      | Gauss's law for continued fraction digits        | 1812  | P | cont_frac, probability                       |                                          | 1928
e5a_quetelet          | the average man: human traits on a bell curve    | 1835  | A | e5a_error_law, clt                           |                                          |
e5a_poisson           | Poisson's law for counts of rare events          | 1837  | P | lln                                          | e_number                                 |
e5a_logistic          | logistic growth: the S-curve (Verhulst)          | 1838  | A | diff_eq                                      | e_number                                 |
e5a_factoring         | is there a fast way to factor large numbers?     | 1801  | U | e5a_unique_fact, sieve                       |                                          |
e5a_quadrature        | Gaussian quadrature: integrals from few samples  | 1814  | P | e5a_hypergeom, cont_frac, e4_lagrange_interp |                                          |
e5a_diff_engine       | the difference engine: tables by machine         | 1822  | A | e3_machine, e4_finite_diff, e4_prony         |                                          |
e5a_ineq              | linear inequalities solved by elimination        | 1827  | P | systems                                      |                                          |
e5a_analytical        | the analytical engine: a programmable machine    | 1837  | A | e5a_diff_engine                              |                                          |
e5a_consequence       | what it means to follow logically (Bolzano)      | 1837  | A | logic                                        |                                          |
uniform_conv          | uniform convergence                              | 1841  | A | continuity, e5a_cont_sum                     | limit                                    |
dioph_approx          | approximating numbers by fractions               | 1842  | P | cont_frac, e5a_pigeonhole                    |                                          |
quaternions           | quaternions                                      | 1843  | A | complex_plane                                |                                          |
program               | a program for a computing engine (Lovelace)      | 1843  | A | e5a_analytical, bernoulli_numbers            |                                          |
vector_space          | vectors and vector spaces (Grassmann)            | 1844  | A | coordinates, complex_plane                   |                                          |
transcendental        | transcendental numbers exist (Liouville)         | 1844  | P | cont_frac, dioph_approx, e4_lambert_transc   |                                          |
catalan               | Catalan's conjecture                             | 1844  | P | diophant                                     | ideals                                   | 2002
navier_stokes         | Navier-Stokes equations                          | 1845  | A | e4_euler_fluid                               |                                          |
invariants            | invariant theory                                 | 1845  | A | determinants, class_number                   |                                          |
boolean               | Boolean algebra                                  | 1847  | A | logic, e5a_peacock                           |                                          |
ideals                | ideal numbers and ideals (Kummer, Dedekind)      | 1847  | A | e5b_nonunique                                | primes                                   |
gauss_bonnet          | Gauss-Bonnet theorem                             | 1848  | P | gauss_curvature                              | green_stokes                             |
twin_primes           | twin prime conjecture                            | 1849  | U | infprimes                                    |                                          |
plateau               | Plateau's problem on minimal surfaces            | 1849  | P | e4_minimal                                   |                                          | 1930
dirichlet_principle   | Dirichlet's principle                            | 1850  | P | potential, variations                        |                                          | 1900
riemann_surface       | Riemann surfaces                                 | 1851  | A | cauchy_integral, abelian                     | e5b_continuation                         |
riemann_mapping       | Riemann mapping theorem                          | 1851  | P | cauchy_integral, dirichlet_principle, e4_conformal |                                          | 1900
four_color            | four color problem                               | 1852  | P | graphs                                       | polyhedron                               | 1976
riemann_integral      | the Riemann integral                             | 1854  | A | e5a_cauchy_int, fourier                      |                                          |
manifold              | manifolds and Riemannian geometry                | 1854  | A | gauss_curvature, non_euclidean, e5b_ndim     |                                          |
matrix                | matrices                                         | 1858  | A | determinants, invariants                     | systems                                  |
zeta                  | the Riemann zeta function                        | 1859  | A | euler_product, l_functions                   | cauchy_integral, e5b_continuation, gamma |
rh                    | the Riemann hypothesis                           | 1859  | U | zeta                                         |                                          |
epsilon_delta         | epsilon-delta rigor (Weierstrass)                | 1861  | A | limit, uniform_conv                          |                                          |
riemann_roch          | Riemann-Roch theorem                             | 1865  | P | riemann_surface, abelian                     | dirichlet_principle                      | 1874
maxwell               | Maxwell's equations                              | 1865  | A | green_stokes, potential                      | wave_eq                                  |
knots                 | knots as mathematical objects                    | 1867  | A | e5b_listing, e5b_vortex                      |                                          |
e5b_nonunique         | prime factorization need not be unique (Kummer)  | 1844  | P | e5a_gaussian_int                             | e5a_unique_fact                          |
e5b_regular           | Fermat's last theorem for regular primes         | 1850  | P | ideals, flt                                  | bernoulli_numbers                        |
e5b_bertrand          | a prime always lies between n and 2n (Bertrand)  | 1845  | P | e5a_cauchy_perm, infprimes                   | e5b_chebyshev                            | 1852
e5b_chebyshev         | Chebyshev's bounds on the number of primes       | 1850  | P | pnt                                          | stirling                                 |
e5b_explicit          | primes counted by the zeros of zeta (Riemann)    | 1859  | P | zeta, pnt                                    |                                          | 1895
e5b_divisor           | Dirichlet's divisor problem: how small an error? | 1849  | U | class_number                                 | harmonic                                 |
e5b_unit              | Dirichlet's unit theorem for number rings        | 1846  | P | e3_pell_solvable, dioph_approx               |                                          |
e5b_kronecker_weber   | Kronecker-Weber theorem on abelian number fields | 1853  | P | galois, e5a_cyclotomy                        | ideals                                   | 1896
e5b_hermite_quintic   | the quintic solved with elliptic functions       | 1858  | P | abel_ruffini, elliptic_functions             | e3_tschirnhaus                           |
e5b_bias              | Chebyshev's bias: do 4n + 3 primes stay ahead?   | 1853  | U | dirichlet_primes, e5b_chebyshev              | rh                                       |
e5b_octonions         | octonions: numbers in eight dimensions           | 1843  | A | quaternions                                  |                                          |
e5b_abstract_group    | groups defined abstractly, by a table (Cayley)   | 1854  | A | group, e5a_peacock                           |                                          |
e5b_cayley_hamilton   | Cayley-Hamilton: a matrix obeys its own equation | 1858  | P | matrix, quaternions                          | eigenvalues                              | 1878
e5b_gordan            | Gordan's theorem: finitely many basic invariants | 1868  | P | invariants                                   |                                          |
e5b_jordan_holder     | a group's building blocks are fixed (Jordan)     | 1869  | P | galois                                       |                                          | 1889
e5b_mathieu           | the first groups that fit no family (Mathieu)    | 1861  | P | group                                        |                                          |
e5b_logic_machine     | a machine that draws conclusions (Jevons)        | 1869  | A | boolean                                      |                                          |
e5b_bolzano           | infinite sets taken as real objects (Bolzano)    | 1851  | A | galileo, infinite                            |                                          |
e5b_grassmann_arith   | the laws of arithmetic proved by induction       | 1861  | P | induction                                    | add, mul                                 |
e5b_kirkman           | Kirkman's schoolgirl problem                     | 1850  | P | combinations                                 |                                          | 1971
e5b_hamilton_cycle    | a round trip through every point (Hamilton)      | 1856  | A | graphs                                       |                                          |
e5b_kirchhoff         | Kirchhoff's theorem: counting a network's trees  | 1847  | P | determinants, systems                        | graphs                                   |
e5b_li_shanlan        | Li Shanlan's identity for binomial sums          | 1867  | P | e2_zhu_diff                                  | pascal_triangle                          | 1954
e5b_continuation      | analytic continuation: a piece fixes the whole   | 1842  | P | power_series, uniform_conv                   | cauchy_integral                          |
e5b_rearrange         | some series, reordered, reach any sum (Riemann)  | 1854  | P | e5a_rearrange                                | harmonic                                 |
e5b_extreme           | a continuous function reaches its maximum        | 1861  | P | continuity, epsilon_delta                    | reals                                    |
e5b_gibbs             | the Gibbs overshoot in Fourier sums (Wilbraham)  | 1848  | P | fourier                                      |                                          |
e5b_approx            | best approximation by polynomials (Chebyshev)    | 1854  | P | taylor                                       |                                          |
e5b_cauchy_kov        | Cauchy-Kovalevskaya theorem: solutions exist     | 1842  | P | wave_eq, power_series, e5a_ode_exist         |                                          | 1875
e5b_shock             | shock waves: smooth flow can break (Riemann)     | 1860  | P | e4_euler_fluid                               |                                          |
e5b_descent           | steepest descent: step downhill, repeat (Cauchy) | 1847  | P | newton_method, least_squares                 |                                          | 1944
e5b_governor          | when is a feedback loop stable? (Maxwell)        | 1868  | P | e4_linear_ode                                | fta, e5a_sturm                           | 1877
e5b_bienayme          | Bienaymé-Chebyshev inequality: few stray far     | 1853  | P | lln                                          | expectation                              |
e5b_maxwell_dist      | Maxwell's distribution of molecular speeds       | 1860  | A | e5a_error_law                                |                                          |
e5b_frequency         | probability as long-run frequency (Ellis, Venn)  | 1843  | A | lln                                          |                                          |
e5b_peirce            | a rule for rejecting stray measurements (Peirce) | 1852  | A | e5a_error_law                                | normal                                   |
e5b_ndim              | geometry in more than three dimensions           | 1843  | A | coordinates                                  |                                          |
e5b_schlafli          | the regular shapes of four dimensions (Schläfli) | 1852  | P | solids, e5b_ndim                             |                                          |
e5b_beltrami          | non-Euclidean geometry is as sound as Euclid's   | 1868  | P | non_euclidean, gauss_curvature               | manifold, axioms                         |
e5b_27lines           | every smooth cubic surface holds 27 lines        | 1849  | P | projective                                   |                                          |
e5b_3264              | how many conics touch five given conics? (3264)  | 1848  | P | conics, e4_bezout                            |                                          | 1864
e5b_bravais           | only 14 kinds of crystal lattice exist (Bravais) | 1848  | P | solids                                       |                                          |
e5b_listing           | topology named: shape without size (Listing)     | 1847  | A | graphs, polyhedron, e3_analysis_situs        |                                          |
e5b_mobius            | the Möbius strip: a surface with one side        | 1858  | A | e5b_listing                                  |                                          |
e5b_surfaces          | closed surfaces sorted by their number of holes  | 1863  | P | riemann_surface, e5a_lhuilier                |                                          | 1907
e5b_vortex            | vortex rings in a perfect fluid last forever     | 1858  | P | e4_euler_fluid, green_stokes                 |                                          |
e5b_planimeter        | the planimeter: area by tracing the edge         | 1854  | P | calculus                                     | green_stokes                             |
e5b_hermite_problem   | a repeating pattern for cube roots? (Hermite)    | 1848  | U | cont_frac                                    |                                          |
e5b_inf_regular       | are there infinitely many regular primes?        | 1850  | U | e5b_regular                                  |                                          |

# 1870 to 1930
e6_trig_unique        | a function has only one trigonometric series     | 1870  | P | fourier                                      | uniform_conv                             |
reals                 | the real numbers constructed (Dedekind, Cantor)  | 1872  | A | e5a_cauchy_seq, epsilon_delta, incommens     |                                          |
sets                  | set theory (Cantor)                              | 1874  | A | e6_trig_unique, reals, e5b_bolzano           |                                          |
uncountable           | the real numbers cannot be counted               | 1874  | P | sets, transcendental                         | reals                                    |
e6_line_plane         | a line has as many points as a plane             | 1877  | P | uncountable                                  |                                          |
ch                    | the continuum hypothesis                         | 1878  | U | uncountable                                  | zfc                                      |
predicate_logic       | predicate logic (Frege)                          | 1879  | A | e3_reasoning_calculus, boolean, function     |                                          |
e6_cantor_set         | the Cantor set                                   | 1883  | A | sets                                         | reals                                    |
ordinals              | ordinal and cardinal numbers                     | 1883  | A | uncountable, e6_trig_unique                  |                                          |
e6_well_order         | every set can be well-ordered (Cantor, Zermelo)  | 1883  | P | ordinals                                     | choice                                   | 1904
e6_logicism           | arithmetic as a branch of logic (Frege)          | 1884  | A | predicate_logic                              |                                          |
e6_recursion          | definition by recursion (Dedekind)               | 1888  | P | induction                                    | sets                                     |
peano                 | Peano's axioms for arithmetic                    | 1889  | A | e6_recursion, e5b_grassmann_arith            | count, induction, axioms                 |
diagonal              | Cantor's diagonal argument                       | 1891  | P | uncountable                                  |                                          |
e6_power_set          | a set has more subsets than members (Cantor)     | 1891  | P | diagonal                                     |                                          |
russell               | Russell's paradox                                | 1901  | P | e6_power_set, e6_logicism                    |                                          |
choice                | the axiom of choice                              | 1904  | A | e6_well_order                                |                                          |
intuitionism          | intuitionism (Brouwer)                           | 1907  | A | infinite, russell                            |                                          |
zfc                   | the Zermelo-Fraenkel axioms for set theory       | 1908  | A | russell, choice                              | sets, predicate_logic                    |
type_theory           | type theory (Russell)                            | 1908  | A | russell                                      | predicate_logic                          |
e6_lowenheim          | Löwenheim-Skolem: countable models always exist  | 1915  | P | predicate_logic                              | choice                                   | 1920
consistency           | can mathematics prove its own consistency?       | 1920  | P | intuitionism, hilbert_geometry, peano        | incompleteness                           | 1931
e6_suslin             | Suslin's problem on the ordering of the line     | 1920  | U | reals, ordinals                              | zfc                                      |
e6_truth_tables       | truth tables decide propositional logic (Post)   | 1921  | P | boolean, predicate_logic                     |                                          |
e6_banach_tarski      | one ball cut and rebuilt as two (Banach-Tarski)  | 1924  | P | choice, lebesgue                             | group                                    |
entscheidung          | is there a method to decide every statement?     | 1928  | P | e6_truth_tables, consistency                 | turing, lambda                           | 1936
e6_presburger         | arithmetic with addition alone is decidable      | 1929  | P | entscheidung, peano                          |                                          |
completeness          | completeness of first-order logic                | 1929  | P | e6_lowenheim, entscheidung                   |                                          |
e6_weier_critique     | a minimum need not be attained (Weierstrass)     | 1870  | P | dirichlet_principle                          | variations                               |
e6_weierstrass_fn     | a continuous curve with no tangent anywhere      | 1872  | P | continuity, fourier                          | epsilon_delta                            |
e6_picard             | Picard's theorem: at most one value is missed    | 1879  | P | cauchy_integral, elliptic_functions          |                                          |
modular_forms         | modular forms                                    | 1880  | A | e5a_theta, riemann_surface                   | group                                    |
e6_automorphic        | automorphic functions (Poincaré, Klein)          | 1881  | A | modular_forms, non_euclidean                 |                                          |
e6_uniformization     | uniformization of Riemann surfaces               | 1882  | P | e6_automorphic, riemann_mapping              |                                          | 1907
e6_weier_approx       | any continuous curve is nearly a polynomial      | 1885  | P | continuity, fourier                          | uniform_conv                             |
e6_functionals        | functions of functions (Volterra)                | 1887  | A | variations, function                         |                                          |
e6_peano_curve        | a curve that fills a square (Peano)              | 1890  | P | e6_line_plane, continuity                    |                                          |
e6_borel_sets         | Borel sets and their measure                     | 1898  | A | sets, e5b_continuation                       |                                          |
e6_integral_eq        | Fredholm's theory of integral equations          | 1900  | P | potential, e6_weier_critique, e6_functionals | determinants                             |
lebesgue              | measure and the Lebesgue integral                | 1902  | A | riemann_integral, e6_borel_sets              |                                          |
e6_koch               | the Koch snowflake                               | 1904  | A | e6_weierstrass_fn                            |                                          |
metric_space          | metric spaces                                    | 1906  | A | e6_functionals, sets                         | reals                                    |
e6_compact            | compactness: every sequence has a limit point    | 1906  | A | metric_space, e5b_extreme                    |                                          |
hilbert_space         | Hilbert space                                    | 1906  | A | e6_integral_eq, fourier                      | vector_space                             |
e6_spectral           | the spectral theorem (Hilbert)                   | 1906  | P | hilbert_space, eigenvalues                   |                                          |
e6_riesz_fischer      | square-summable functions form a Hilbert space   | 1907  | P | lebesgue, hilbert_space                      | fourier                                  |
e6_normal_numbers     | almost every number has evenly spread digits     | 1909  | P | e6_borel_sets, lln                           |                                          |
e6_normal_pi          | are the digits of pi evenly spread?              | 1909  | U | e6_normal_numbers, pizu                      |                                          |
e6_weyl_law           | a drum's overtones reveal its area (Weyl)        | 1911  | P | e6_integral_eq, wave_eq                      | eigenvalues                              |
topological_space     | topological spaces (Hausdorff)                   | 1914  | A | metric_space, e6_compact                     | sets                                     |
e6_lusin_conj         | do Fourier series converge almost everywhere?    | 1915  | P | fourier, e6_riesz_fischer                    |                                          | 1966
bieberbach            | Bieberbach conjecture                            | 1916  | P | riemann_mapping, power_series                | e6_loewner                               | 1984
e6_loewner            | Loewner's equation for a growing slit            | 1923  | P | bieberbach                                   |                                          |
kakeya                | the Kakeya problem                               | 1917  | U | e6_convex                                    | hausdorff_dim                            |
e6_radon              | a function recovered from line integrals (Radon) | 1917  | P | e6_integral_eq                               |                                          |
hausdorff_dim         | fractional dimension (Hausdorff)                 | 1918  | A | lebesgue, e6_cantor_set, e6_koch             | metric_space                             |
e6_julia              | iterating a complex function (Julia, Fatou)      | 1918  | A | newton_method, e6_picard                     |                                          |
banach                | Banach spaces                                    | 1922  | A | e6_riesz_fischer, metric_space               | vector_space                             |
e6_nomogram           | nomograms: calculating with drawn charts         | 1884  | A | coordinates, logarithms, e5a_duality         |                                          |
e6_runge_kutta        | Runge-Kutta methods for differential equations   | 1895  | P | e4_euler_method                              |                                          |
e6_finite_diff        | solving equations on a grid (Richardson)         | 1910  | P | e4_finite_diff, potential                    | wave_eq                                  | 1928
e6_whittaker          | a smooth signal is fixed by its samples          | 1915  | P | e4_lagrange_interp, e5a_fourier_tr           |                                          |
e6_vernam             | the one-time pad cipher (Vernam)                 | 1917  | P | binary, e2_freq                              | probability, information                 | 1949
e6_betti              | Betti numbers: counting a shape's holes          | 1871  | A | riemann_surface, polyhedron                  |                                          |
e6_dim_invariant      | dimension survives continuous deformation        | 1877  | P | e6_line_plane                                | e6_degree                                | 1911
e6_jordan_curve       | a closed loop splits the plane in two (Jordan)   | 1887  | P | continuity, cauchy_integral                  |                                          | 1905
e6_presentations      | groups from generators and relations (Dyck)      | 1882  | A | e5b_abstract_group                           |                                          |
topology              | topology (Poincaré)                              | 1895  | A | manifold, e6_betti, e6_qualitative           |                                          |
fundamental_group     | the fundamental group                            | 1895  | A | topology, e6_automorphic                     | group                                    |
homology              | homology                                         | 1895  | A | topology                                     |                                          |
poincare              | the Poincaré conjecture                          | 1904  | P | fundamental_group, homology                  | ricci_flow, geometrization               | 2003
e6_word_problem       | the word problem for groups (Dehn)               | 1911  | P | fundamental_group, e6_presentations          | turing                                   | 1955
e6_degree             | how many times a map wraps around (Brouwer)      | 1911  | A | homology                                     |                                          |
fixed_point           | Brouwer's fixed-point theorem                    | 1911  | P | e6_degree                                    |                                          |
e6_inscribed          | does every loop hold the corners of a square?    | 1911  | U | e6_jordan_curve                              |                                          |
e6_hairy_ball         | you cannot comb a hairy ball flat                | 1912  | P | e6_degree                                    |                                          |
e6_triangulation      | can every manifold be triangulated?              | 1924  | P | homology                                     | seiberg_witten, topological_space        | 2013
alexander_poly        | Alexander polynomial for knots                   | 1928  | A | knots, homology                              |                                          |
e6_klein_model        | non-Euclidean geometry inside projective (Klein) | 1871  | P | e5b_beltrami, projective                     |                                          |
erlangen              | geometry as the study of symmetry (Klein)        | 1872  | A | e6_klein_model, group                        | invariants                               |
lie                   | Lie groups and Lie algebras                      | 1874  | A | erlangen, galois, diff_eq                    |                                          |
e6_convex             | convex bodies and the Brunn-Minkowski inequality | 1887  | P | isoperim                                     |                                          |
e6_spinors            | spinors (Cartan)                                 | 1913  | A | lie_classification, quaternions              |                                          |
lie_classification    | classification of simple Lie algebras            | 1894  | P | lie                                          | eigenvalues                              |
hilbert_geometry      | Hilbert's axioms for geometry                    | 1899  | A | axioms, e6_klein_model                       | reals                                    |
diff_forms            | differential forms (Cartan)                      | 1899  | A | green_stokes, vector_space                   |                                          |
tensors               | tensor calculus                                  | 1900  | A | manifold, invariants                         |                                          |
e6_dehn               | equal volume without equal pieces (Dehn)         | 1900  | P | volume, hilbert_geometry                     |                                          |
e6_hilbert6           | can physics be given axioms? (Hilbert)           | 1900  | U | hilbert_geometry                             | probability                              |
e6_special_rel        | special relativity (Lorentz transformations)     | 1905  | A | maxwell                                      | group, e6_vector_calc                    |
e6_spacetime          | spacetime as four-dimensional geometry           | 1908  | A | e6_special_rel, non_euclidean, e5b_ndim      |                                          |
gr                    | Einstein's field equations                       | 1915  | A | tensors, e6_spacetime                        | manifold, variations                     |
connection            | connections and parallel transport               | 1917  | A | gr, gauss_curvature                          | tensors                                  |
noether               | Noether's theorem on symmetry and conservation   | 1918  | P | gr, lie, euler_lagrange                      |                                          |
e6_weyl_gauge         | gauge invariance (Weyl)                          | 1918  | A | connection, maxwell                          | noether                                  |
e6_sylow              | Sylow's theorems on prime-power subgroups        | 1872  | P | group, galois                                |                                          |
e6_icosahedron        | the quintic solved by the icosahedron (Klein)    | 1884  | P | erlangen, e5b_hermite_quintic, solids        | galois, modular_forms, e3_tschirnhaus    |
e6_basis              | Hilbert's basis theorem on finite generation     | 1890  | P | e5b_gordan                                   |                                          |
e6_inv_galois         | is every finite group a Galois group? (Hilbert)  | 1892  | U | galois                                       |                                          |
e6_nullstellensatz    | Hilbert's zeros theorem (Nullstellensatz)        | 1893  | P | e6_basis                                     | coordinates                              |
representations       | representation theory                            | 1896  | A | e5b_abstract_group, determinants, matrix     |                                          |
e6_lattices           | lattices as an algebra of order (Dedekind)       | 1897  | A | boolean, ideals                              |                                          |
e6_hilbert17          | is a positive polynomial a sum of squares?       | 1900  | P | invariants                                   | field                                    | 1927
burnside              | the Burnside problem                             | 1902  | P | e6_presentations                             |                                          | 1964
field                 | fields as abstract structures (Steinitz)         | 1910  | A | p_adic, galois, e5a_finite_field             |                                          |
ring                  | rings and ideals as abstract structures          | 1921  | A | ideals, e6_basis, field                      |                                          |
e6_e_transc           | e is transcendental (Hermite)                    | 1873  | P | e4_lambert_transc, transcendental            |                                          |
e6_dedekind_zeta      | zeta functions of number fields (Dedekind)       | 1877  | A | zeta, ideals                                 |                                          |
e6_lucas_lehmer       | Lucas-Lehmer test for Mersenne primes            | 1878  | P | e3_mersenne_list, fibonacci                  |                                          | 1930
e6_schubert           | Schubert's calculus for counting figures         | 1879  | P | e5b_3264                                     | cohomology                               | 1930
pi_transcendental     | pi is transcendental (Lindemann)                 | 1882  | P | e6_e_transc, euler_formula, squaring         |                                          |
e6_dedekind_weber     | curves treated like number fields (Dedekind)     | 1882  | A | ideals, riemann_surface                      |                                          |
e6_aliquot            | do chains of divisor sums always end or cycle?   | 1888  | U | amicable, perfect                            |                                          |
e6_geom_numbers       | geometry of numbers (Minkowski)                  | 1891  | P | e6_convex, class_number, dioph_approx        |                                          |
p_adic                | p-adic numbers                                   | 1897  | A | modular_arith, power_series, ideals          |                                          |
e6_mertens            | Mertens's conjecture                             | 1897  | P | rh                                           | e8_lll                                   | 1985
e6_hilbert7           | is 2 to the power root 2 transcendental?         | 1900  | P | pi_transcendental                            |                                          | 1934
elliptic_curve        | elliptic curves and their group law              | 1901  | A | elliptic_functions, diophant                 | group                                    |
e6_mordell_thm        | Mordell's theorem on rational points of cubics   | 1901  | P | elliptic_curve                               | e3_descent                               | 1922
e6_lindelof           | the Lindelöf hypothesis                          | 1908  | U | rh                                           |                                          |
e6_wieferich          | are there infinitely many Wieferich primes?      | 1909  | U | e5a_germain, fermat_little                   |                                          |
e6_carmichael         | infinitely many fake primes (Carmichael numbers) | 1910  | P | fermat_little                                |                                          | 1994
e6_surfaces           | classification of algebraic surfaces (Enriques)  | 1914  | P | riemann_roch, riemann_surface                |                                          | 1964
e6_ramanujan_pi       | Ramanujan's fast series for pi                   | 1914  | P | modular_forms, elliptic_integrals            |                                          | 1987
sieves                | sieve methods (Brun)                             | 1915  | P | sieve, twin_primes, goldbach                 |                                          |
ramanujan_tau         | Ramanujan's conjecture on tau                    | 1916  | P | modular_forms                                | weil, etale                              | 1974
circle_method         | the circle method (Hardy, Littlewood)            | 1918  | P | partitions, generating, cauchy_integral      |                                          |
class_field           | class field theory                               | 1920  | P | e5b_kronecker_weber, class_number, reciprocity | l_functions                              |
e6_mock_theta         | mock theta functions (Ramanujan)                 | 1920  | A | e5a_theta                                    | modular_forms                            |
e6_hasse              | local-global principle (Hasse-Minkowski)         | 1921  | P | p_adic                                       | reciprocity                              |
e6_artin_rh           | Riemann hypothesis for curves mod p (Artin)      | 1921  | P | rh, e6_dedekind_zeta                         | e5a_finite_field, e6_dedekind_weber      | 1948
mordell               | Mordell's conjecture                             | 1922  | P | e6_mordell_thm                               | riemann_surface                          | 1983
e6_artin_conj         | Artin's conjecture on L-functions                | 1923  | U | class_field, representations, e6_dedekind_zeta | l_functions                              |
e6_hardy_litt         | Hardy-Littlewood conjectures on prime patterns   | 1923  | U | circle_method, twin_primes                   |                                          |
e6_ergodic_hyp        | the ergodic hypothesis (Boltzmann)               | 1871  | A | hamiltonian, e5b_maxwell_dist                |                                          |
e6_entropy            | entropy as a count of arrangements (Boltzmann)   | 1877  | A | e6_ergodic_hyp, combinations, logarithms     |                                          |
e6_qualitative        | the qualitative theory of motion (Poincaré)      | 1881  | A | diff_eq, three_body                          |                                          |
e6_vector_calc        | vector calculus: grad, div, curl                 | 1881  | A | quaternions, maxwell                         | green_stokes                             |
e6_homoclinic         | tangled orbits in the three-body problem         | 1890  | P | e6_qualitative                               | hamiltonian                              |
e6_lyapunov           | stability of motion (Lyapunov)                   | 1892  | P | e6_qualitative, e5b_governor                 |                                          |
e6_heaviside          | Heaviside's operational calculus                 | 1893  | P | e4_linear_ode, maxwell                       | e4_laplace_transform                     | 1916
e6_kdv                | Korteweg-de Vries equation for solitary waves    | 1895  | A | e4_euler_fluid                               |                                          |
e6_painleve           | can gravity fling a body away in finite time?    | 1895  | P | three_body                                   |                                          | 1992
e6_hilbert16          | Hilbert's 16th problem: counting limit cycles    | 1900  | U | e6_qualitative                               |                                          |
e6_sundman            | a series solves the three-body problem (Sundman) | 1912  | P | three_body, e5b_cauchy_kov                   |                                          |
e6_bose               | counting identical particles (Bose)              | 1924  | A | e6_entropy                                   |                                          |
e6_lotka_volterra     | predator-prey equations (Lotka, Volterra)        | 1925  | A | e5a_logistic, e6_qualitative                 |                                          |
e6_matrix_mech        | matrix mechanics (Heisenberg, Born, Jordan)      | 1925  | A | matrix, hamiltonian, fourier                 |                                          |
e6_schrodinger        | the Schrödinger equation                         | 1926  | A | wave_eq, hamiltonian                         | e5a_sturm_liou                           |
qm                    | quantum mechanics in Hilbert space               | 1927  | A | e6_matrix_mech, e6_schrodinger, hilbert_space | e6_spectral                              |
e6_uncertainty        | the uncertainty principle                        | 1927  | P | e6_matrix_mech                               | e5a_fourier_tr                           |
e6_delta              | the delta function (Dirac)                       | 1927  | P | e6_heaviside, qm                             | distributions                            | 1945
e6_dirac              | the Dirac equation                               | 1928  | A | qm, e6_spacetime                             | e6_spinors                               |
e6_branching          | will a family name die out? (Galton-Watson)      | 1874  | P | probability, generating                      |                                          | 1930
e6_correlation        | correlation and regression (Galton)              | 1888  | A | e5a_quetelet, least_squares                  |                                          |
statistics            | statistical inference (Pearson, Fisher)          | 1900  | A | e6_correlation, clt                          | bayes                                    |
e6_bachelier          | a random-walk model of prices (Bachelier)        | 1900  | A | normal, expectation                          |                                          |
e6_einstein_bm        | Brownian motion as diffusion (Einstein)          | 1905  | A | e6_entropy, e5a_heat                         | normal                                   |
markov                | Markov chains                                    | 1906  | A | lln                                          | matrix, e5b_bienayme                     |
e6_student            | Student's t-test for small samples               | 1908  | P | statistics                                   | normal                                   | 1925
e6_likelihood         | maximum likelihood (Fisher)                      | 1912  | A | statistics, bayes                            |                                          |
e6_polya_walk         | a random walker returns home, but not in 3D      | 1921  | P | probability                                  | stirling                                 |
brownian              | Brownian motion as mathematics (Wiener)          | 1923  | A | e6_einstein_bm, lebesgue                     |                                          |
e6_significance       | significance tests and the p-value (Fisher)      | 1925  | A | e6_student, e6_likelihood                    |                                          |
e6_walras             | do prices that clear every market exist?         | 1874  | P | systems                                      | fixed_point                              | 1954
e6_kempe              | Kempe chains (from a flawed four-colour proof)   | 1879  | P | four_color                                   |                                          |
e6_five_color         | five colours suffice for any map (Heawood)       | 1890  | P | e6_kempe                                     | polyhedron                               |
e6_farkas             | Farkas's lemma on linear inequalities            | 1902  | P | e5a_ineq                                     |                                          |
e6_zermelo            | in chess one side can force a win or a draw      | 1913  | P | sets                                         | induction                                |
e6_konig              | König's theorem on matchings in graphs           | 1916  | P | graphs, determinants                         |                                          |
e6_schur              | Schur's theorem on coloured sums                 | 1916  | P | e5a_germain                                  |                                          |
e6_borel_games        | mixed strategies in games (Borel)                | 1921  | A | expectation                                  |                                          |
e6_waerden            | van der Waerden's theorem on progressions        | 1927  | P | e6_schur                                     |                                          |
minimax               | minimax theorem (game theory)                    | 1928  | P | e6_borel_games, e6_zermelo                   | fixed_point                              |

# 1930 to 1975
ramsey                | Ramsey's theorem                                 | 1930  | P | entscheidung                                 | induction, e5a_pigeonhole                |
incompleteness        | Gödel's incompleteness theorems                  | 1931  | P | consistency, type_theory                     | diagonal, peano                          |
ergodic               | ergodic theorems                                 | 1931  | P | e6_ergodic_hyp, hilbert_space                | lebesgue                                 |
kolmogorov            | Kolmogorov's axioms for probability              | 1933  | A | lebesgue, e6_normal_numbers                  | sets                                     |
robbins               | are Robbins algebras Boolean?                    | 1933  | P | boolean                                      | atp                                      | 1996
morse                 | Morse theory                                     | 1934  | P | variations, homology                         | manifold                                 |
leray                 | Navier-Stokes smoothness problem                 | 1934  | U | e7a_weak                                     |                                          |
cohomology            | cohomology                                       | 1935  | A | homology, e7a_derham                         |                                          |
fiber_bundle          | fiber bundles                                    | 1935  | A | manifold, e7a_hopf                           | topological_space                        |
homotopy_groups       | homotopy groups                                  | 1935  | A | fundamental_group, e7a_hopf                  |                                          |
char_classes          | characteristic classes                           | 1935  | A | fiber_bundle, e6_hairy_ball                  | cohomology                               |
turing                | Turing machines and computability                | 1936  | A | entscheidung, incompleteness                 |                                          |
halting               | the halting problem cannot be decided            | 1936  | P | turing                                       | diagonal                                 |
lambda                | lambda calculus                                  | 1936  | A | type_theory, entscheidung                    |                                          |
sobolev               | Sobolev spaces                                   | 1936  | A | banach, dirichlet_principle                  | lebesgue                                 |
von_neumann_alg       | operator algebras (von Neumann)                  | 1936  | A | qm, representations                          | hilbert_space, ring                      |
collatz               | the Collatz conjecture                           | 1937  | U | evenodd                                      |                                          |
structures            | mathematics as structures (Bourbaki)             | 1939  | A | ring, hilbert_geometry                       | sets                                     |
martingale            | martingales                                      | 1940  | A | kolmogorov                                   | expectation                              |
neurons               | artificial neural networks                       | 1943  | A | boolean, turing                              |                                          |
ito                   | stochastic calculus (Itô)                        | 1944  | P | brownian, e7a_kolm_eq                        | calculus, kolmogorov, martingale         |
e7a_truth             | arithmetic cannot define its own truth (Tarski)  | 1933  | P | incompleteness                               | diagonal                                 |
e7a_gentzen           | Gentzen's proof that arithmetic is consistent    | 1936  | P | incompleteness                               | ordinals, peano                          |
e7a_constructible     | the continuum hypothesis cannot be disproved     | 1938  | P | ch, choice                                   | zfc, ordinals                            |
e7a_post              | is any unsolvable problem easier than halting?   | 1944  | P | halting                                      |                                          | 1956
e7a_church_turing     | Church-Turing thesis on what can be computed     | 1936  | A | turing, lambda                               |                                          |
e7a_switching         | switch circuits obey Boolean algebra (Shannon)   | 1937  | P | boolean                                      | binary                                   |
e7a_stone             | Boolean algebras are algebras of sets (Stone)    | 1936  | P | boolean, topological_space                   | choice                                   |
e7a_haar              | Haar measure: volume on any continuous group     | 1933  | P | lie, lebesgue                                | topological_space                        |
e7a_jordan_alg        | Jordan algebras, built for quantum theory        | 1933  | A | qm                                           | matrix                                   |
e7a_vinogradov        | every large odd number is a sum of three primes  | 1937  | P | e4_weak_goldbach, circle_method              | l_functions                              |
e7a_cramer            | Cramér's conjecture on gaps between primes       | 1936  | U | pnt                                          |                                          |
e7a_erdos_kac         | the number of prime factors follows a bell curve | 1939  | P | clt, sieves                                  | primes                                   |
e7a_lehmer            | Lehmer's problem on the size of polynomial roots | 1933  | U | mersenne                                     |                                          |
e7a_derham            | de Rham's theorem: calculus detects holes        | 1931  | P | diff_forms, homology                         | green_stokes                             |
e7a_hopf              | the Hopf map: a 3-sphere wrapped onto a 2-sphere | 1931  | P | e6_degree                                    | complex, e5a_linking                     |
e7a_borsuk_ulam       | Borsuk-Ulam: opposite points with equal weather  | 1933  | P | e6_degree                                    |                                          |
e7a_whitney_embed     | every manifold fits inside flat space (Whitney)  | 1936  | P | manifold                                     |                                          |
e7a_hodge             | Hodge theory: one harmonic form for each hole    | 1934  | P | e7a_derham, potential                        | manifold                                 | 1943
e7a_borsuk_conj       | Borsuk's question on cutting shapes smaller      | 1933  | P | e7a_borsuk_ulam                              |                                          | 1993
e7a_chern_gb          | Gauss-Bonnet in higher dimensions (Chern)        | 1944  | P | gauss_bonnet, fiber_bundle                   | diff_forms, char_classes, connection     |
e7a_basis             | must a separable Banach space have a basis?      | 1932  | P | banach                                       |                                          | 1973
e7a_gelfand           | commutative algebras are functions on a space    | 1941  | P | banach, e7a_stone                            | ring                                     |
e7a_weak              | Navier-Stokes always has a weak solution (Leray) | 1934  | P | navier_stokes                                | lebesgue, sobolev                        |
e7a_k41               | Kolmogorov's scaling law for turbulence          | 1941  | A | navier_stokes                                |                                          |
e7a_structural        | systems whose behaviour survives small changes   | 1937  | A | e6_qualitative                               | topology                                 |
e7a_kolm_eq           | Kolmogorov's equations for random processes      | 1931  | P | markov, e6_bachelier, e6_einstein_bm         | e5a_heat                                 |
e7a_prediction        | predicting a noisy signal (Wiener, Kolmogorov)   | 1941  | P | least_squares, e5a_fourier_tr                | hilbert_space, kolmogorov, ergodic       |
e7a_neyman_pearson    | Neyman-Pearson lemma: the most powerful test     | 1933  | P | e6_significance                              |                                          |
e7a_belief            | probability as betting odds (Ramsey, de Finetti) | 1931  | A | bayes                                        | expectation                              |
e7a_kuratowski        | which graphs can be drawn flat (Kuratowski)      | 1930  | P | graphs                                       | polyhedron                               |
e7a_turan             | Turán's theorem on graphs with no clique         | 1941  | P | ramsey, graphs                               |                                          |
e7a_hadwiger          | Hadwiger's conjecture on colouring graphs        | 1943  | U | four_color, e7a_kuratowski                   |                                          |
e7a_erdos_szekeres    | how many points force a convex polygon?          | 1935  | U | ramsey                                       |                                          |
e7a_fem               | finite elements: solving on a mesh of triangles  | 1943  | P | dirichlet_principle, e6_finite_diff          | sobolev                                  | 1968
e7a_kantorovich       | transport plans and their prices (Kantorovich)   | 1942  | P | monge                                        | simplex                                  |
e7a_tsp               | the travelling salesman problem                  | 1930  | A | e5b_hamilton_cycle                           |                                          |
e7a_utility           | consistent preferences act like expected utility | 1944  | P | minimax, e4_utility                          |                                          | 1947
e7a_onsager           | the Ising magnet solved exactly in 2D (Onsager)  | 1944  | P | eigenvalues                                  | matrix                                   |
e7a_wigner            | particles classified by symmetry (Wigner)        | 1939  | P | representations, e6_dirac                    | lie, e7a_haar                            |
category              | categories and functors                          | 1945  | A | cohomology                                   | sets                                     |
distributions         | distributions (generalized functions)            | 1945  | A | sobolev, e6_delta                            | banach                                   |
sheaf                 | sheaves                                          | 1946  | A | cohomology, fiber_bundle                     | topological_space                        |
simplex               | linear programming and the simplex method        | 1947  | P | matrix                                       | systems, e6_farkas                       |
prob_method           | the probabilistic method (Erdős)                 | 1947  | P | ramsey, probability                          |                                          |
information           | information theory (Shannon)                     | 1948  | A | markov, e7a_prediction                       | kolmogorov, logarithms, e6_entropy       |
path_integral         | Feynman's path integral                          | 1948  | A | qm, lagrangian                               |                                          |
weil                  | the Weil conjectures                             | 1949  | P | e6_artin_rh, cohomology                      | etale                                    | 1974
invariant_subspace    | the invariant subspace problem                   | 1949  | U | e6_spectral                                  |                                          |
renormalization       | renormalization                                  | 1949  | A | e6_dirac, path_integral                      |                                          |
hodge                 | the Hodge conjecture                             | 1950  | U | e7a_hodge                                    | cohomology                               |
codes                 | error-correcting codes                           | 1950  | P | information                                  | binary, e5a_finite_field                 |
nash                  | Nash equilibrium                                 | 1950  | P | minimax, fixed_point                         |                                          |
calderon_zygmund      | singular integrals (Calderón, Zygmund)           | 1952  | P | fourier, potential                           | lebesgue                                 |
mcmc                  | Markov chain Monte Carlo                         | 1953  | P | e7b_monte_carlo, markov                      |                                          |
kam                   | KAM theorem on stable orbits                     | 1954  | P | e4_solar_stability, hamiltonian              | newton_method, dioph_approx              | 1963
gauge                 | gauge theory (Yang-Mills)                        | 1954  | A | e6_weyl_gauge, lie                           | connection, fiber_bundle                 |
cobordism             | cobordism (Thom)                                 | 1954  | P | char_classes, homotopy_groups                | manifold, e7b_spectral                   |
exotic_spheres        | exotic spheres (Milnor)                          | 1956  | P | cobordism, fiber_bundle                      | char_classes, morse                      |
homological           | homological algebra                              | 1956  | A | category                                     | ring, e7b_spectral, cohomology           |
atp                   | automated theorem proving                        | 1956  | A | e7b_stored_program, predicate_logic, e6_presburger | completeness                             |
control               | optimal control (Pontryagin, Bellman)            | 1956  | P | hamiltonian                                  | variations                               | 1958
trace_formula         | Selberg trace formula                            | 1956  | P | modular_forms, riemann_surface               | representations, lie                     |
k_theory              | K-theory                                         | 1957  | A | e7b_hrr                                      | sheaf, e7b_bott, homological             |
modularity            | modularity conjecture (Taniyama-Shimura)         | 1957  | P | elliptic_curve, modular_forms                | modularity_lifting, galois_reps          | 2001
random_graphs         | random graphs                                    | 1959  | A | prob_method, graphs                          |                                          |
e7b_spectral          | spectral sequences: computing in stages (Leray)  | 1946  | A | sheaf                                        |                                          |
e7b_serre_spheres     | most homotopy groups of spheres are finite       | 1951  | P | e7b_spectral, homotopy_groups                | fiber_bundle                             |
e7b_hrr               | Riemann-Roch in every dimension (Hirzebruch)     | 1954  | P | riemann_roch, sheaf, cobordism               | char_classes                             |
e7b_bott              | Bott periodicity (homotopy repeats in cycles)    | 1957  | P | morse, homotopy_groups                       | lie                                      |
e7b_nash_embed        | any curved space fits inside flat space (Nash)   | 1956  | P | e7a_whitney_embed                            | newton_method                            |
e7b_eversion          | a sphere can be turned inside out (Smale)        | 1958  | P | homotopy_groups                              | fiber_bundle                             |
e7b_calabi            | Calabi conjecture on prescribing curvature       | 1954  | P | char_classes, manifold                       |                                          | 1977
e7b_chevalley         | simple Lie algebras give finite simple groups    | 1955  | P | lie_classification, e5a_finite_field         | group, field                             |
e7b_roth_approx       | algebraic numbers resist approximation (Roth)    | 1955  | P | transcendental, dioph_approx                 |                                          |
e7b_roth_ap           | dense sets hold three evenly spaced numbers      | 1953  | P | e6_waerden, circle_method                    |                                          |
e7b_schinzel          | Schinzel's hypothesis on primes in polynomials   | 1958  | U | dirichlet_primes, twin_primes                |                                          |
e7b_erdos_straus      | is 4/n always a sum of three unit fractions?     | 1948  | U | unitfrac, diophant                           |                                          |
e7b_harish            | Harish-Chandra's characters for Lie groups       | 1954  | P | e7a_wigner, distributions                    | lie                                      |
e7b_stored_program    | the stored-program computer (von Neumann)        | 1945  | A | turing, neurons                              | boolean                                  |
e7b_monte_carlo       | the Monte Carlo method (computing by chance)     | 1946  | P | lln, e7b_stored_program                      |                                          |
e7b_kadison_singer    | Kadison-Singer problem on quantum states         | 1959  | P | von_neumann_alg, qm                          |                                          | 2015
e7b_onsager           | Onsager's conjecture on turbulence               | 1949  | P | e7a_k41, e4_euler_fluid                      | distributions, e8_convex_int             | 2018
e7b_percolation       | percolation: seeping through a random maze       | 1957  | A | graphs, e7b_monte_carlo                      | kolmogorov                               |
e7b_wigner            | Wigner's semicircle law for random matrices      | 1955  | P | eigenvalues, qm                              |                                          |
e7b_feynman_kac       | Feynman-Kac formula (heat flow as random paths)  | 1949  | P | path_integral, brownian                      |                                          |
e7b_fpu               | the Fermi-Pasta-Ulam puzzle: why no equilibrium? | 1955  | U | e6_ergodic_hyp, e7b_stored_program           |                                          |
e7b_lewy              | a smooth linear equation with no solution (Lewy) | 1957  | P | e5b_cauchy_kov                               | distributions                            |
e7b_superposition     | many-variable functions built from one-variable  | 1957  | P | continuity                                   | function                                 |
e7b_stein             | Stein's paradox: averages are not the best guess | 1956  | P | statistics                                   | least_squares, normal                    |
e7b_saw               | how far does a self-avoiding walk wander?        | 1949  | U | e6_polya_walk                                |                                          |
e7b_robbins_monro     | stochastic approximation (Robbins, Monro)        | 1951  | P | newton_method, statistics                    |                                          |
e7b_cramer_rao        | Cramér-Rao bound on the precision of estimates   | 1945  | P | e6_likelihood                                |                                          |
e7b_ks_entropy        | entropy of a dynamical system (Kolmogorov)       | 1958  | A | information, ergodic                         |                                          |
e7b_channel           | reliable messages over a noisy channel (Shannon) | 1948  | P | information                                  |                                          | 1954
e7b_distinct          | Erdős's distinct distances problem               | 1946  | P | two_squares                                  | e8_ff_kakeya                             | 2015
e7b_hadwiger_nelson   | how many colours does the plane need? (Nelson)   | 1950  | U | four_color                                   | graphs                                   |
e7b_hirsch            | Hirsch conjecture on paths across a polytope     | 1957  | P | simplex                                      |                                          | 2012
e7b_maxflow           | the most flow equals the smallest cut            | 1956  | P | e6_konig, simplex                            |                                          |
e7b_rice              | no program can decide what programs do (Rice)    | 1953  | P | halting                                      |                                          |
e7b_determinacy       | infinite games with a sure winner (Gale-Stewart) | 1953  | P | e6_zermelo                                   | choice                                   |
e7b_automata          | finite automata and regular languages (Kleene)   | 1951  | P | neurons, turing                              |                                          |
e7b_turing_test       | the imitation game (Turing test)                 | 1950  | A | e7b_stored_program                           | turing                                   |
e7b_perceptron        | the perceptron: a network that learns            | 1958  | P | neurons                                      |                                          | 1962
e7b_cg                | conjugate gradients for large linear systems     | 1952  | P | e5b_descent, e7b_stored_program              | matrix                                   |
e7b_arrow             | no voting rule is fair in every way (Arrow)      | 1951  | P | e4_condorcet                                 |                                          |
schemes               | schemes (Grothendieck)                           | 1960  | A | sheaf, weil                                  | ring, category                           |
sato_tate             | Sato-Tate conjecture                             | 1960  | P | elliptic_curve, weil                         | modularity_lifting, galois_reps, l_functions | 2011
h_cobordism           | Poincaré conjecture in high dimensions (Smale)   | 1961  | P | poincare, morse, cobordism                   |                                          |
forcing               | forcing (Cohen)                                  | 1963  | P | e7a_constructible, zfc                       | e6_lowenheim                             |
index_theorem         | Atiyah-Singer index theorem                      | 1963  | P | k_theory, e7b_hrr, cobordism                 | char_classes, pseudodiff                 |
odd_order             | odd order theorem (Feit-Thompson)                | 1963  | P | representations, group                       |                                          |
chaos                 | chaos: sensitive dependence (Lorenz)             | 1963  | A | e6_qualitative, navier_stokes                | diff_eq                                  |
etale                 | étale cohomology                                 | 1963  | A | schemes, weil                                | cohomology, galois                       |
derived               | derived categories                               | 1963  | A | homological, category                        | sheaf                                    |
motives               | motives (Grothendieck)                           | 1964  | A | etale, weil                                  | category                                 |
bsd                   | Birch and Swinnerton-Dyer conjecture             | 1965  | U | e6_mordell_thm, l_functions                  | modularity                               |
fft                   | fast Fourier transform                           | 1965  | P | e5a_fourier_tr                               | complex                                  |
complexity            | complexity classes (time and space)              | 1965  | A | turing                                       |                                          |
penrose_sing          | singularity theorems (Penrose, Hawking)          | 1965  | P | gr, topology                                 | manifold                                 |
pseudodiff            | pseudodifferential operators                     | 1965  | A | calderon_zygmund, index_theorem              | distributions, fourier                   |
langlands             | the Langlands program                            | 1967  | U | e6_artin_conj, trace_formula, e7b_harish     | l_functions, lie, galois_reps            |
solitons              | solitons and inverse scattering                  | 1967  | P | e6_kdv, e7b_fpu, qm                          | eigenvalues                              |
hyperbolic_dyn        | hyperbolic dynamics (Smale, Anosov)              | 1967  | A | e7c_horseshoe, non_euclidean                 | manifold                                 |
galois_reps           | Galois representations                           | 1968  | A | etale, elliptic_curve                        | galois, representations, p_adic          |
hilbert_tenth         | Hilbert's tenth problem cannot be decided        | 1970  | P | halting, diophant, fibonacci                 | pell, crt                                |
np_complete           | NP-completeness                                  | 1971  | P | complexity, atp, e7c_ptime                   | boolean, turing                          |
p_np                  | P versus NP                                      | 1971  | U | np_complete                                  | e7c_ptime                                |
e7c_chen              | Chen's theorem: even = prime + almost-prime      | 1966  | P | goldbach, sieves                             |                                          | 1973
e7c_pair_corr         | are zeta zeros spaced like random eigenvalues?   | 1973  | U | rh, e7b_wigner                               | eigenvalues                              |
e7c_local_langlands   | local Langlands for GL(n) (one prime at a time)  | 1970  | P | langlands                                    | class_field, galois_reps, etale          | 2001
e7c_grobner           | Gröbner bases for solving polynomial systems     | 1965  | P | ring, gcd                                    | systems                                  |
e7c_leech             | the Leech lattice in 24 dimensions               | 1967  | A | kepler, codes                                |                                          |
e7c_sporadic          | new sporadic simple groups (Janko, Conway)       | 1965  | P | odd_order, e5b_mathieu                       | e7c_leech, e7b_chevalley                 |
e7c_topos             | toposes: spaces that carry their own logic       | 1970  | A | etale, forcing                               | intuitionism, category                   |
e7c_ch_indep          | axioms cannot settle the continuum hypothesis    | 1963  | P | forcing                                      | zfc                                      |
e7c_determinacy       | axiom of determinacy: every game has a winner    | 1962  | A | e7b_determinacy, choice                      |                                          |
e7c_nonstandard       | infinitesimals made rigorous (Robinson)          | 1961  | P | completeness, e3_infinitesimal               | reals                                    |
e7c_curry_howard      | proofs are programs (Curry-Howard)               | 1969  | P | lambda, intuitionism                         | type_theory                              |
e7c_surgery           | surgery: classifying manifolds by cut and paste  | 1963  | P | h_cobordism, exotic_spheres                  | cobordism                                |
e7c_kervaire          | the Kervaire invariant problem (exotic spheres)  | 1963  | P | e7c_surgery                                  | homotopy_groups                          | 2009
e7c_haken_unknot      | an algorithm that recognises the unknot (Haken)  | 1961  | P | knots                                        | fundamental_group                        |
e7c_virtual_haken     | the virtual Haken conjecture on 3-manifolds      | 1968  | P | e7c_haken_unknot                             | geometrization, hyperbolic_groups        | 2012
e7c_willmore          | the Willmore conjecture on the least-bent torus  | 1965  | P | surface_curvature                            | plateau                                  | 2012
e7c_drum              | can one hear the shape of a drum? (Kac)          | 1966  | P | e6_weyl_law                                  | eigenvalues                              | 1992
e7c_horseshoe         | horseshoe map: chaos that survives small changes | 1960  | P | e7a_structural, e6_homoclinic, morse         |                                          |
e7c_life              | Conway's Game of Life (cellular automata)        | 1970  | A | turing, neurons                              |                                          |
e7c_restriction       | the restriction conjecture in Fourier analysis   | 1967  | U | calderon_zygmund                             | fourier                                  |
e7c_percolation       | square-grid percolation turns on at exactly 1/2  | 1960  | P | e7b_percolation                              | kolmogorov                               | 1980
e7c_kalman            | the Kalman filter for tracking through noise     | 1960  | P | e7a_prediction, control                      | markov                                   |
e7c_black_scholes     | Black-Scholes formula for pricing options        | 1973  | P | ito, e6_bachelier                            | brownian                                 |
e7c_vc                | VC dimension: when learning from samples works   | 1971  | P | lln, e7b_perceptron                          | statistics                               |
e7c_aic               | Akaike's criterion for choosing a model (AIC)    | 1973  | A | information, e6_likelihood                   |                                          |
e7c_perfect_graph     | the strong perfect graph conjecture (Berge)      | 1961  | P | four_color, information, e6_konig            |                                          | 2002
e7c_aperiodic         | tile sets that fit only in non-repeating ways    | 1961  | P | entscheidung, halting                        |                                          | 1966
e7c_karatsuba         | Karatsuba: multiplying faster than at school     | 1960  | P | mul                                          | base10                                   |
e7c_strassen          | matrices multiplied in fewer than n cubed steps  | 1969  | P | matrix                                       |                                          |
e7c_matmul_q          | how fast can two matrices be multiplied?         | 1969  | U | e7c_strassen                                 |                                          |
e7c_schonhage         | multiplying huge numbers by Fourier transform    | 1971  | P | fft, e7c_karatsuba                           | modular_arith                            |
e7c_ptime             | efficient means polynomial time (Edmonds)        | 1965  | A | turing, simplex                              |                                          |
e7c_kolmogorov_cx     | randomness as incompressibility (Kolmogorov)     | 1965  | A | information, turing                          |                                          |
e7c_perceptron        | limits of the perceptron (Minsky, Papert)        | 1969  | P | e7b_perceptron                               |                                          |
e7c_qr                | the QR algorithm for eigenvalues                 | 1961  | P | eigenvalues                                  | matrix                                   |
e7c_bell              | Bell's theorem: no local hidden variables        | 1964  | P | qm                                           | kolmogorov                               |
e7c_censorship        | cosmic censorship: are singularities hidden?     | 1969  | U | penrose_sing                                 |                                          |
e7c_rg                | the renormalization group (Wilson)               | 1971  | A | renormalization, e7a_onsager                 | path_integral                            |

# 1975 to 2024
e8_random_prime       | primality tests using chance (Miller-Rabin)      | 1976  | P | e6_carmichael, complexity                    |                                          |
public_key            | public-key cryptography                          | 1976  | A | complexity, modular_arith                    |                                          |
e8_one_way            | do one-way functions exist?                      | 1976  | U | public_key, p_np                             |                                          |
e8_rsa                | RSA encryption                                   | 1977  | A | public_key, totient                          | e5a_factoring                            |
e8_lll                | lattice basis reduction (LLL)                    | 1982  | P | gcd, e6_geom_numbers                         |                                          |
e8_bbp                | a formula for isolated digits of pi (BBP)        | 1995  | P | e8_lll, trig_series                          |                                          |
primes_p              | testing primality in polynomial time (AKS)       | 2002  | P | e8_random_prime, fermat_little               |                                          |
e8_apery              | zeta(3) is irrational (Apéry)                    | 1978  | P | zeta, e4_zeta3                               | irrational                               |
e8_zeta5              | is zeta(5) irrational?                           | 1978  | U | e8_apery                                     |                                          |
e8_mason_stothers     | abc for polynomials (Mason-Stothers)             | 1981  | P | diophant                                     | calculus                                 |
abc                   | the abc conjecture                               | 1985  | U | e8_mason_stothers, elliptic_curve            |                                          |
e8_iut                | is Mochizuki's claimed proof of abc correct?     | 2012  | U | abc                                          |                                          |
e8_ribet              | modularity would imply Fermat (Frey, Ribet)      | 1985  | P | flt, modularity                              | galois_reps                              | 1986
modularity_lifting    | modularity lifting (Taylor, Wiles)               | 1995  | P | e8_ribet, modularity, galois_reps            | langlands                                |
e8_serre_conj         | Serre's modularity conjecture                    | 1987  | P | galois_reps, modular_forms                   | modularity_lifting                       | 2008
e8_kolyvagin          | Birch-Swinnerton-Dyer for rank 0 and 1           | 1988  | P | bsd, modular_forms                           | modularity                               |
e8_padic_hodge        | p-adic Hodge theory (Fontaine)                   | 1982  | A | e7a_hodge, etale                             | galois_reps, p_adic                      |
e8_fontaine_mazur     | Fontaine-Mazur conjecture                        | 1993  | U | e8_padic_hodge, modularity                   |                                          |
perfectoid            | perfectoid spaces                                | 2011  | A | e8_padic_hodge, schemes                      |                                          |
condensed             | condensed mathematics                            | 2019  | A | perfectoid, sheaf                            | topological_space                        |
e8_liquid             | a new theorem checked by machine (liquid tensor) | 2020  | P | condensed, formal_proof                      |                                          | 2022
fundamental_lemma     | the fundamental lemma                            | 1983  | P | langlands, trace_formula                     | perverse                                 | 2008
e8_drinfeld_lafforgue | Langlands for function fields (GL(n))            | 1978  | P | langlands, weil                              | etale                                    | 2002
e8_geom_langlands     | geometric Langlands conjecture                   | 1987  | P | e8_drinfeld_lafforgue, perverse              | derived                                  | 2024
e8_andre_oort         | André-Oort conjecture                            | 1989  | P | mordell, modular_forms                       | e8_pila_wilkie                           | 2021
e8_cubes_42           | 42 as a sum of three cubes (found by computer)   | 2019  | P | waring, diophant                             |                                          |
e8_gpy                | small gaps between primes (GPY)                  | 2005  | P | twin_primes, sieves                          |                                          |
bounded_gaps          | bounded gaps between primes (Zhang)              | 2013  | P | e8_gpy, twin_primes                          | weil                                     |
e8_sphere_8_24        | densest sphere packings in dimensions 8 and 24   | 2016  | P | e7c_leech, modular_forms                     |                                          |
e8_monster            | the monster group constructed (Griess)           | 1980  | P | e7c_sporadic                                 |                                          |
moonshine             | monstrous moonshine                              | 1979  | P | modular_forms, representations               | e8_monster, e8_vertex                    | 1992
e8_vertex             | vertex operator algebras                         | 1986  | A | moonshine, e8_cft                            |                                          |
finite_simple         | classification of finite simple groups           | 1983  | P | odd_order, e8_monster                        | e7b_chevalley                            | 2004
mmp                   | minimal model program (Mori)                     | 1982  | A | e6_surfaces                                  | schemes                                  |
e8_bchm               | minimal models for varieties of general type     | 2006  | P | mmp                                          |                                          |
e8_abundance          | the abundance conjecture                         | 1985  | U | mmp                                          |                                          |
e8_kazhdan_lusztig    | Kazhdan-Lusztig conjecture                       | 1979  | P | representations, lie                         |                                          | 1981
perverse              | perverse sheaves                                 | 1982  | A | e8_kazhdan_lusztig, derived                  | sheaf, etale                             |
motivic               | motivic cohomology (Voevodsky)                   | 1996  | A | motives, k_theory                            | schemes, homotopy_groups                 |
e8_bloch_kato         | norm residue theorem (Bloch-Kato conjecture)     | 1986  | P | k_theory, etale                              | motivic                                  | 2011
e8_beilinson          | Beilinson's conjectures on special values        | 1984  | U | bsd, k_theory, motives                       |                                          |
e8_string             | superstring theory                               | 1984  | A | gauge, gr                                    | renormalization                          |
e8_cft                | conformal field theory                           | 1984  | A | e7c_rg, lie                                  | cauchy_integral                          |
mirror                | mirror symmetry                                  | 1991  | A | e8_string, e8_cft                            | e7b_calabi                               |
e8_quintic            | counting curves on the quintic threefold         | 1991  | P | mirror                                       |                                          | 1996
e8_gw                 | Gromov-Witten invariants                         | 1993  | A | pseudoholomorphic, e8_quintic                |                                          |
e8_witten_conj        | Witten's conjecture on moduli of curves          | 1990  | P | riemann_surface, solitons                    | path_integral                            | 1992
e8_hms                | homological mirror symmetry (Kontsevich)         | 1994  | U | mirror, derived, floer                       |                                          |
e8_telescope          | the telescope conjecture in homotopy theory      | 1984  | P | homotopy_groups, cobordism                   |                                          | 2023
infinity_categories   | infinity-categories                              | 2006  | A | category, derived                            | homotopy_groups                          |
e8_ads_cft            | AdS/CFT correspondence                           | 1997  | U | e8_string, e8_cft                            | gr                                       |
mass_gap              | Yang-Mills existence and mass gap                | 2000  | U | gauge, renormalization                       |                                          |
e8_witten_morse       | Morse theory from supersymmetry (Witten)         | 1982  | A | morse, path_integral                         | e7a_hodge                                |
tqft                  | topological quantum field theory                 | 1988  | A | path_integral, jones, donaldson              |                                          |
quantum_groups        | quantum groups                                   | 1985  | A | lie, solitons                                |                                          |
e8_canonical          | canonical bases of quantum groups                | 1990  | A | quantum_groups                               |                                          |
e8_mckay              | regular solids match Lie algebras (McKay)        | 1980  | P | lie_classification, representations          | solids                                   |
e8_e8_calc            | the representations of E8 computed               | 2007  | P | lie_classification, e8_kazhdan_lusztig       |                                          |
e8_hyp3               | most three-manifolds are hyperbolic (Thurston)   | 1978  | P | non_euclidean, manifold                      |                                          |
geometrization        | geometrization conjecture (Thurston)             | 1982  | P | e8_hyp3, e6_uniformization, poincare         |                                          | 2003
ricci_flow            | Ricci flow                                       | 1982  | A | manifold, tensors                            |                                          |
e8_perelman           | Ricci flow with surgery (Perelman)               | 2002  | P | ricci_flow, geometrization                   |                                          |
freedman              | Poincaré conjecture in dimension four (Freedman) | 1982  | P | h_cobordism, poincare                        |                                          |
smooth_four           | smooth Poincaré conjecture in dimension four     | 1982  | U | freedman, exotic_spheres                     |                                          |
donaldson             | Donaldson's invariants of four-manifolds         | 1983  | A | gauge, index_theorem                         |                                          |
e8_exotic_r4          | four-space has exotic smooth structures          | 1983  | P | freedman, donaldson                          |                                          |
e8_11_8               | the 11/8 conjecture on four-manifolds            | 1982  | U | freedman                                     | seiberg_witten                           |
seiberg_witten        | Seiberg-Witten invariants                        | 1994  | A | donaldson, gauge                             |                                          |
jones                 | the Jones polynomial for knots                   | 1984  | A | von_neumann_alg, knots                       | alexander_poly                           |
e8_jones_unknot       | does the Jones polynomial detect the unknot?     | 1985  | U | jones                                        |                                          |
e8_volume_conj        | the volume conjecture for knots                  | 1997  | U | jones, e8_hyp3                               | quantum_groups                           |
e8_khovanov           | Khovanov homology                                | 1999  | A | jones, category                              | homology, tqft                           |
pseudoholomorphic     | pseudoholomorphic curves (Gromov)                | 1985  | A | hamiltonian, riemann_surface                 |                                          |
e8_nonsqueezing       | a symplectic ball cannot be squeezed (Gromov)    | 1985  | P | pseudoholomorphic                            |                                          |
e8_weinstein          | Weinstein conjecture on periodic orbits          | 1978  | U | hamiltonian                                  |                                          |
floer                 | Floer homology                                   | 1988  | A | e8_witten_morse, pseudoholomorphic           | morse                                    |
e8_poly_growth        | groups of polynomial growth (Gromov)             | 1981  | P | fundamental_group, metric_space              |                                          |
hyperbolic_groups     | hyperbolic groups (Gromov)                       | 1987  | A | e8_poly_growth, non_euclidean, e6_word_problem | fundamental_group                        |
e8_grigorchuk         | a group of intermediate growth (Grigorchuk)      | 1984  | P | e8_poly_growth, burnside                     |                                          |
e8_virtual_fibering   | virtual fibering conjecture (Thurston)           | 1982  | P | e8_hyp3, e7c_virtual_haken                   | hyperbolic_groups                        | 2012
e8_ncg                | noncommutative geometry (Connes)                 | 1980  | A | von_neumann_alg, index_theorem               | e7a_gelfand                              |
e8_baum_connes        | Baum-Connes conjecture                           | 1982  | U | e8_ncg, k_theory                             |                                          |
e8_connes_embedding   | Connes embedding problem                         | 1976  | P | von_neumann_alg                              | e8_mip_re                                | 2020
e8_mcf                | convex surfaces shrink to round points (Huisken) | 1984  | P | ricci_flow, surface_curvature                |                                          |
e8_yau_minimal        | Yau's conjecture on minimal surfaces             | 1982  | P | plateau, morse                               |                                          | 2018
e8_stability_mink     | flat spacetime is stable under small ripples     | 1993  | P | gr                                           | wave_eq                                  |
e8_viscosity          | viscosity solutions (Crandall-Lions)             | 1983  | A | control, variations                          |                                          |
e8_brenier            | optimal transport maps (Brenier)                 | 1987  | P | e7a_kantorovich                              |                                          |
e8_ckn                | Navier-Stokes singularities are rare (CKN)       | 1982  | P | leray, hausdorff_dim                         |                                          |
e8_convex_int         | wild non-unique solutions of fluid equations     | 2009  | P | e4_euler_fluid, e7b_nash_embed               | distributions                            |
e8_soliton_res        | do all waves break up into solitons?             | 1985  | U | solitons                                     |                                          |
wavelets              | wavelets                                         | 1984  | A | e5a_fourier_tr, calderon_zygmund             | hilbert_space                            |
e8_daubechies         | compactly supported wavelets (Daubechies)        | 1988  | P | wavelets                                     |                                          |
e8_compressed         | compressed sensing                               | 2004  | P | wavelets, e8_lasso                           | simplex, e8_karmarkar                    |
sle                   | Schramm-Loewner evolution                        | 2000  | A | brownian, e8_cardy, e6_loewner               | ito                                      |
e8_cardy              | Cardy's formula for percolation                  | 1992  | P | e8_cft, e7b_percolation                      |                                          | 2001
e8_brownian_frontier  | the Brownian frontier has dimension 4/3          | 1982  | P | brownian, fractals                           | sle                                      | 2000
e8_kpz                | KPZ equation for growing surfaces                | 1986  | A | ito, e7c_rg                                  |                                          |
e8_reg_struct         | making sense of noisy equations (Hairer)         | 2013  | P | e8_kpz                                       | distributions                            |
e8_tracy_widom        | Tracy-Widom law for largest eigenvalues          | 1994  | P | e7b_wigner, solitons                         |                                          |
e8_kpz_univ           | KPZ universality conjecture                      | 2000  | U | e8_kpz, e8_tracy_widom                       |                                          |
e8_parisi             | Parisi's formula for spin glasses                | 1979  | P | renormalization                              |                                          | 2006
e8_shuffle            | seven shuffles are enough to mix a deck          | 1992  | P | markov, representations                      |                                          |
szemeredi             | Szemerédi's theorem                              | 1975  | P | e6_waerden, e7b_roth_ap                      |                                          |
e8_furstenberg        | Szemerédi's theorem by ergodic theory            | 1977  | P | szemeredi, ergodic                           |                                          |
e8_regularity         | Szemerédi regularity lemma                       | 1978  | P | szemeredi, graphs                            |                                          |
e8_gowers             | higher-order Fourier analysis (Gowers)           | 1998  | A | szemeredi, e7b_roth_ap                       |                                          |
green_tao             | Green-Tao theorem                                | 2004  | P | szemeredi, e8_gowers, e8_furstenberg         | sieves                                   |
e8_erdos_ap           | Erdős's conjecture on arithmetic progressions    | 1976  | U | szemeredi                                    | harmonic                                 |
e8_sum_product        | the sum-product conjecture                       | 1983  | U | add, mul                                     |                                          |
e8_ramanujan_graphs   | optimal expander graphs built (Ramanujan graphs) | 1988  | P | graphs, ramanujan_tau                        | eigenvalues                              |
e8_local_lemma        | Lovász local lemma                               | 1975  | P | prob_method                                  |                                          |
e8_ramsey_exp         | an exponential improvement for Ramsey numbers    | 2023  | P | ramsey, prob_method                          |                                          |
e8_ff_kakeya          | Kakeya over finite fields (Dvir)                 | 1999  | P | kakeya, e5a_finite_field                     |                                          | 2008
e8_cap_set            | the cap set problem                              | 1987  | P | e7b_roth_ap                                  | e8_ff_kakeya                             | 2016
e8_wz                 | identities proved by algorithm (Wilf-Zeilberger) | 1990  | P | e5a_hypergeom, atp                           | binomial                                 |
e8_pfr                | polynomial Freiman-Ruzsa conjecture (Marton)     | 1999  | P | e8_gowers                                    | information                              | 2023
graph_minors          | graph minor theorem (Robertson-Seymour)          | 2004  | P | e7a_kuratowski                               |                                          |
e8_union_closed       | Frankl's union-closed sets conjecture            | 1979  | U | combinations                                 |                                          |
fractals              | fractals (Mandelbrot)                            | 1975  | A | hausdorff_dim                                |                                          |
e8_mandelbrot         | the Mandelbrot set                               | 1980  | A | fractals, e6_julia                           |                                          |
e8_mlc                | is the Mandelbrot set locally connected?         | 1982  | U | e8_mandelbrot                                |                                          |
e8_feigenbaum         | universal constants in period doubling           | 1978  | P | chaos, e7c_rg                                |                                          | 1982
e8_lorenz             | the Lorenz attractor is truly chaotic (Tucker)   | 1998  | P | chaos, hyperbolic_dyn                        | e8_computer_proof, e8_ieee               | 1999
e8_ratner             | Ratner's theorems on unipotent flows             | 1990  | P | ergodic, lie                                 |                                          |
e8_que                | quantum unique ergodicity conjecture             | 1994  | U | ergodic, qm                                  |                                          |
e8_figure8            | figure-eight orbit of three bodies               | 1993  | P | three_body, variations                       |                                          | 2000
e8_paris_harrington   | a natural statement arithmetic cannot prove      | 1977  | P | incompleteness, ramsey                       | peano                                    |
e8_reverse_math       | reverse mathematics                              | 1975  | A | incompleteness, peano                        |                                          |
e8_pd                 | projective determinacy from large cardinals      | 1985  | P | e7c_determinacy, ordinals                    | zfc                                      |
e8_ultimate_l         | Woodin's Ultimate L conjecture                   | 2010  | U | e7a_constructible, e8_pd                     |                                          |
e8_pfa                | the proper forcing axiom                         | 1984  | A | forcing                                      | zfc                                      |
e8_ominimal           | o-minimal structures (tame geometry)             | 1984  | A | predicate_logic, reals                       |                                          |
e8_pila_wilkie        | counting rational points on tame sets            | 2006  | P | e8_ominimal, dioph_approx                    |                                          |
e8_chaitin            | Chaitin's omega: a number no program can compute | 1975  | P | halting, e7c_kolmogorov_cx                   |                                          |
e8_bb5                | the fifth busy beaver number                     | 1989  | P | halting                                      | formal_proof                             | 2024
e8_computer_proof     | proof by exhaustive computer check               | 1976  | A | four_color, e7b_stored_program               |                                          |
proof_assistant       | proof assistants                                 | 1986  | A | atp, e7c_curry_howard                        | type_theory, lambda                      |
formal_proof          | machine-checked proof                            | 2005  | A | proof_assistant, e8_computer_proof           |                                          |
e8_flyspeck           | Kepler conjecture machine-checked (Flyspeck)     | 2014  | P | formal_proof, kepler                         |                                          |
e8_univalence         | univalence axiom (Voevodsky)                     | 2009  | A | type_theory, homotopy_groups                 |                                          |
hott                  | homotopy type theory                             | 2013  | A | e8_univalence, infinity_categories           | proof_assistant                          |
e8_boolean_pyth       | Boolean Pythagorean triples problem              | 1985  | P | e6_schur, triples                            | e8_computer_proof                        | 2016
e8_hat                | one tile that tiles only without repeating       | 1977  | P | e7c_aperiodic                                |                                          | 2023
e8_ellipsoid          | linear programming in polynomial time            | 1979  | P | simplex, complexity                          |                                          |
lp_polynomial         | strongly polynomial linear programming?          | 1979  | U | e8_ellipsoid, simplex                        |                                          |
e8_karmarkar          | interior-point methods (Karmarkar)               | 1984  | P | e8_ellipsoid                                 | newton_method                            |
zero_knowledge        | zero-knowledge proofs                            | 1985  | A | public_key, np_complete                      | e8_one_way                               |
e8_ip_pspace          | what interactive proofs can prove (IP = PSPACE)  | 1990  | P | zero_knowledge, complexity                   |                                          |
pcp                   | PCP theorem                                      | 1992  | P | e8_ip_pspace, np_complete                    | codes                                    |
e8_ugc                | unique games conjecture                          | 2002  | U | pcp                                          |                                          |
e8_mip_re             | MIP* = RE: entangled provers verify halting      | 2020  | P | e8_ip_pspace, e7c_bell                       | halting, quantum_computing               |
e8_circuit_lb         | parity needs deep circuits (lower bounds)        | 1981  | P | p_np, e7a_switching                          |                                          |
e8_natural_proofs     | the natural proofs barrier to P vs NP            | 1994  | P | e8_circuit_lb, p_np                          | e8_one_way                               |
e8_derandom           | can every random algorithm be derandomized?      | 1977  | U | e8_random_prime, complexity                  |                                          |
eth                   | exponential time hypothesis                      | 1999  | U | np_complete, p_np                            |                                          |
quantum_computing     | quantum computation                              | 1985  | A | e7a_church_turing, qm                        |                                          |
shor                  | Shor's factoring algorithm                       | 1994  | P | quantum_computing, e5a_factoring             | fft, cont_frac                           |
e8_grover             | Grover's quantum search                          | 1996  | P | quantum_computing                            |                                          |
e8_qec                | quantum error correction                         | 1995  | P | codes, shor                                  |                                          |
e8_bqp_np             | can quantum computers solve NP-hard problems?    | 1993  | U | quantum_computing, p_np                      |                                          |
e8_sensitivity        | sensitivity conjecture                           | 1992  | P | boolean                                      | eigenvalues                              | 2019
e8_babai              | graph isomorphism in quasi-polynomial time       | 2015  | P | graphs, complexity                           | finite_simple                            |
e8_nash_hard          | finding a Nash equilibrium is hard (PPAD)        | 2006  | P | nash, complexity                             | fixed_point                              |
fast_mult             | multiplying in n log n steps                     | 2019  | P | e7c_schonhage                                | mul                                      |
e8_mult_lower         | is n log n the fastest multiplication can be?    | 2019  | U | fast_mult                                    |                                          |
e8_em                 | EM algorithm for incomplete data                 | 1977  | P | e6_likelihood                                |                                          |
e8_bootstrap          | the bootstrap (resampling)                       | 1979  | P | statistics, e7b_monte_carlo                  | clt                                      | 1981
e8_fdr                | controlling the false discovery rate             | 1995  | P | e6_significance                              |                                          |
e8_lasso              | sparse regression (lasso)                        | 1996  | A | least_squares                                |                                          |
e8_pac                | learnability defined (PAC learning)              | 1984  | A | complexity, statistics                       |                                          |
backprop              | backpropagation                                  | 1986  | P | e7b_perceptron, control                      | calculus, e5b_descent                    |
e8_universal_approx   | neural networks can approximate any function     | 1989  | P | e7c_perceptron                               | e6_weier_approx                          |
e8_convnets           | convolutional neural networks                    | 1989  | A | backprop                                     |                                          |
deep_learning         | deep learning                                    | 2012  | A | backprop, e8_convnets                        | e7b_robbins_monro                        |
e8_attention          | attention and the transformer                    | 2017  | A | deep_learning                                |                                          |
e8_generalize         | why do huge neural networks generalize?          | 2017  | U | deep_learning, e7c_vc                        | e8_pac                                   |
neural_proving        | neural networks that search for proofs           | 2020  | A | e8_attention, atp                            | proof_assistant                          |
e8_knot_ml            | a knot theorem suggested by machine learning     | 2021  | P | deep_learning, knots                         | e8_hyp3                                  |
e8_alphatensor        | matrix multiplication schemes found by machine   | 2022  | P | deep_learning, e7c_strassen                  |                                          |
e8_funsearch          | a language model finds larger cap sets           | 2023  | P | e8_attention, e8_cap_set                     |                                          |
e8_olympiad           | olympiad geometry proved by neural search        | 2024  | P | neural_proving                               |                                          |
e8_ieee               | a standard for computer arithmetic (IEEE 754)    | 1985  | A | binary                                       |                                          |
e8_fmm                | fast multipole method                            | 1987  | P | potential                                    |                                          |
e8_gmres              | Krylov methods for huge linear systems (GMRES)   | 1986  | P | e7b_cg                                       | systems                                  |
e8_symplectic_int     | symplectic integrators                           | 1983  | P | hamiltonian                                  |                                          |
`,P),_={rh:["P",2026]};for(const e in _)if(!v.some(r=>r.id===e))throw new Error(`field: LATELY restates "${e}", which is not a row`);const w=[...P,...v.map(e=>_[e.id]?{...e,status:_[e.id][0],proved:_[e.id][1]}:e)];j(w);const L={stamp:"4958c8ef",x:[272.4,303.1,329.9,312,130.5,34.9,-124.5,312.3,152.8,227.5,117.5,-6,138.1,99.6,76.9,219.4,140.5,158.7,-17.9,231.1,-119,86.6,-90.2,187.9,-31,-157.8,389.9,336.9,188.7,64.9,40.2,-248,213.4,287.8,-149,-189.9,-454.5,52.4,-44.5,40.5,-140.3,159.2,-13.2,-277.8,114.6,502.5,-254.5,106.2,239.1,-71.4,-117.5,45.8,66.2,200.3,337.8,229.6,71.7,347.3,294.3,110.8,640.7,453.3,-196.6,-219.9,209.7,-199.5,134.7,457.5,603.1,368.3,371.9,-238,-465.1,42.1,-18.9,-249.7,208.7,345.3,603.3,-189.7,142.4,249.1,33.4,99.6,242.2,263.7,87.5,482.4,170,246.3,553,79.4,407.2,745.3,140.2,585.1,586.5,314.2,101.6,-177.9,23.5,768.8,-221,99.7,80.8,232.5,242.9,232,429.2,-422,292.8,-328.9,-461.2,351.5,-138.5,-103.4,-247.9,128.2,529.5,220.3,-39.2,41.7,-367,611.2,142.5,-53.7,-344.2,292,222,408.5,188.1,-630.5,449.5,288.7,625.2,262.4,806.6,59.7,27,-22.3,675.3,489.1,174.8,-60,223.5,903.1,7.9,13,-20.8,550.2,406.4,261.5,-363.6,-346.1,-372.1,231.2,487.9,284,-704.8,78.9,-727.8,-438.1,-57.3,-128.2,-282.5,-91.4,370.5,127.6,-510.8,-170,-57.7,167.8,371.4,187.1,-10.5,361.7,-284.2,-346.6,-113.1,527.3,280.2,110,-103.4,18.8,385.6,559.4,-508.2,420.3,-85.9,194.7,76.8,-124.4,-132.4,-43,-288.9,183.8,323.8,10.7,-119.4,-151.9,-484.5,-76.7,400.2,17.1,151,-540.7,407.6,522,667,614.5,-408,4.2,-678.4,594,184.8,318.3,80.1,-68.7,549.1,-177,-297,-203.2,542.5,-228.4,163.9,44.4,373.8,129.1,878,166.1,158.4,365.9,-89.1,665.5,-458.4,498,515,493.7,16.7,-219.5,226,-399.6,-139.9,-48.1,-102,-151.3,-272.7,829.7,814.7,802,-196.1,-289.1,851.7,652.7,329.5,766.2,-192.5,512.8,558.2,771.2,557.8,269.3,261,48.8,-182.2,-666.9,-133.1,721.9,-308.3,342.7,464.2,399.4,468.6,-24.2,-266.9,487.2,-335.6,424.5,323.3,133.6,-89.6,14.3,18,569.2,529.8,-99.1,72,424.4,-229,-201.3,70.2,577.8,501.1,676.9,-222.8,-235.9,265.1,-52.6,-121.6,507.8,-61.5,637.1,-3.4,-77,438.4,184.1,-463.3,474.1,-869.5,-396.4,-119.3,-28.3,77.8,-474.6,389,480.3,-491.8,-595.5,-252.2,13.6,-792,-202.1,809.7,336,-597.8,-365.5,151,25.6,366.2,816.1,-122.3,98.3,65.6,-285.8,-658.6,-60.8,207.2,-159.6,755,-911,-70.4,564.6,893.7,-907.1,913,959.4,-31.8,-27.6,-239.4,287.8,854.2,-281.9,-689.8,410.8,47.6,-28.3,-256.3,160.5,-1.6,111.8,-223.6,338.6,-117.8,-382.3,-347.5,571.3,1052.2,521,46,54.8,524.7,633.7,614,611.5,-732,592.2,-377.7,90,227,145.1,110,-594,20.2,445.9,602.8,294.7,34.5,-453.4,78.8,-138.2,-533.7,-557,81.2,-371.6,-485.4,-614.1,663.6,-288.4,-102.2,-569.5,-121.9,-51,-571.3,-269.4,57.2,-559,-517.8,-184.1,-714.8,-627.7,-94.7,-158.7,-196.3,170.6,630.8,-38.7,-173.1,-32,-242,433.7,40.5,705.4,849.8,776.5,-375.8,85.5,173.3,102.2,-27,-346.6,846.4,-605.2,726.1,-468.3,-291.8,133.8,4.2,-178.7,-531.5,-247.2,-258.6,153.4,602,-147.2,488.8,588.9,-105.4,-969.6,60.3,-643.2,-723.3,552.2,380.9,-988.9,-401.5,-706.6,-280.4,-216.2,-37.6,859.2,-315.7,-542.7,-450.1,62.7,714.8,695.9,-658.6,-285.7,-89.3,474.9,36.4,-675.1,-405.9,667,444.8,192.1,615.7,69.1,-635.3,-227.8,-179.1,-432.7,-270,-544.2,-172.5,-622.4,363.8,116.3,-833.5,395.6,93.2,-818.2,-763.9,-360,-470.5,600.3,-298.5,-486,-450.2,-804.6,887.1,101,-208.9,-449.7,-368,212.5,184.2,60,-467.6,-707.9,16.6,101.7,137.8,-449.8,693.2,774.2,215.9,246.8,-308.2,331.6,99.1,713.7,464.1,-245.8,-817.6,817.5,-532.5,-693.6,-451.5,-301.5,-775.2,-866.7,-90.8,-341.4,37.8,163.4,134.1,326.4,-327.5,-637.2,128.6,-131.2,-65.3,-284.3,382.4,357.8,709.2,530,196.7,-351,-438,878.2,199.2,249.4,-118.6,-785.6,-574.8,-557.7,-267.7,-498.7,265.3,-598.7,-818.5,-637.8,-427.7,-388.9,-355.5,357.4,-66.6,-769.7,128.4,-130.7,-324.6,-197.2,-660,-141.2,-326.9,-591.7,-192.5,-628,912,429.4,235.5,-437.1,-539.7,24.4,-1082.8,731,100.9,23.4,-960.5,-387.3,193.5,-116.7,22.6,-10.6,-82.6,454.8,325.2,23,51.6,230.9,-478.3,-803.7,1128.6,310.7,640.5,433.4,-91.3,-270.1,765.4,-266.4,-944.9,-536,-87.7,-126.4,-732.4,-182.4,1082,-367,290.4,131.8,-916.5,-689.7,650.1,47.9,619.7,-776.7,527.7,-201.8,-264.6,624.1,595.9,-435.8,-356.2,736.6,-736.2,-23.9,85.8,-610.8,-666.1,565.3,420.1,255,-220.6,-891,566.4,-232.5,-178.8,-460.7,1003.7,542.3,1.8,-803,-189.5,-368.1,562.1,-27.1,77,-934.1,477.2,-499.4,-48.5,1242.6,-115.2,-141.2,-87.2,-198.2,910.3,708.7,-610.3,-362,444.8,692.7,726.8,939,690.4,652,703.3,295.6,-488.9,-621.6,311.5,1030.3,-22.8,176.1,892,993.6,-188.6,-252.9,575.7,-931.1,-1142.1,1358.1,-758.1,-662.7,-455.6,-338.3,-569.9,-757.4,-897.2,-858.4,1127.9,835.2,1071,535.9,-161.7,-630.1,978.9,765.4,403.9,43.7,-859.5,82.9,957.4,729.6,-639.9,32.2,-296.1,720.6,-334.8,301.8,289.5,-582.5,538.8,827.1,-1040.1,734.8,762.4,-304.6,84.4,1261.1,-1038.8,496.9,-312.8,-739.7,-246.3,674.4,1240.6,-641.9,-873.4,633.7,-22.2,838.8,900.9,769.7,-477.7,80.8,951.7,-641.9,-143.1,-573.5,-578.7,-310.5,1226.9,-993.3,798.4,395,846,874.7,-1057,691.5,932.2,1122.3,-148.5,781.8,636,977.5,1235.8,256,-222,-789.6,-993,-899,-907,-383.7,-517.9,263.9,-357.5,227.4,-1111.6,-846.8,762.3,143.2,-567.4,-886.4,1136.9,847.8,-1028,-473.3,-869.1,392,-69.2,183.8,1083.6,-1165,180.6,601.5,604.9,803.2,-471.9,-576.5,-722.7,-680.9,463,400.3,774.7,-1063.4,683.2,-792.4,761.7,1081.6,-204.1,180.2,-166.3,-932.2,-774.1,-602,-655.7,-928.3,-157.2,-1237,-1369.8,-899.5,389.1,-554.4,806,933.6,-933,-586.8,-150.4,-939.8,-906.7,934.1,999.1,588,-364.5,-616.9,-314.7,-735.9,500.5,-225.6,-517.2,-1017.9,544.7,242,270.8,667.8,-1172.4,667.3,-948.6,-499.8,937.3,1019.3,1097.9,585.3,1015.6,-464.3,-603.6,304.1,1021.8,1051.1,1065.1,1.9,767.3,1166.4,940.5,765,990.7,-881.9,1275.1,637.3,691.3,887.4,959.9,1266.4,1059.9,1224.3,-329,-416.3,-873,-879.5,-237.1,905.5,-593.9,-589.6,-694.5,-715,878.4,1070,1097.6,874.7,-1039.8,-565.2,-998.7,69.5,-300.5,-759.8,1122.4,-51.7,-774.3,-1178.5,-992.1,-736.8,-970.1,-873.7,-1203,-1277.6,-1357.2,-1085.8,-1162.1,-1017.3,-187.1,-31.6,74.8,-782.8,-1007.5,-982.8,-1214.3,-100.7,458.6,-270.1,-947.2,-839.8,-559.7,-1108.9,-825.7,-1071.5,-904.1,291.2,-204.2,450.9,1233.5,1035,-510.3,-289.3,-1272.2,-521.4,-1008.7,-655.9,-811.7,-414.6,158.6,437.8,985.6,753.9,821,-674.9,-995.3,-263.2,634.6,399.9,929.2,-712.9,-1100.2,-851.9,-1118.7,1123.6,-407.6,-729,-806,-837.5,341.4,172,-829.3,1230.6,700.7,407.8,-533.5,-659.2,856.4,-133.6,1026.8,-847.6,-930.5,-89.6,93.2,1186.4,917.5,-794.6,-867.5,-1077,-363.6,1055.9,-960.8,-987.3,-379.5,104.4,1199.6,836.9,-77.5,-398.6,965.8,1349.7,-1102.5,1063.7,536.1,-787.9,-1014.8,1167.8,-743,-918.1,-427,1340.6,1177.7,-773.8,-121.6,-367,807.3,-1096.3,1340.1,474.1,1133.1,758.6,483,486,-1293.4,-917.8,459.6,779.2,-777.8,-735.9,-557.6,105.9,-696.7,-627.6,423.1,473.9,-298.3,-850.7,633.1,856.9,-39.3,823.6,553.2,-504,44.2,1260,1388.8,-11.3,815.7,928.9,-36.5,360,1021.8,1068.5,1059.1],y:[304.9,264.3,207.7,346.9,299.2,231.3,351.4,311.4,425,105.3,334.6,260,373.2,506.4,304.2,234,905.8,296.2,375.3,367.2,236.8,218.6,201.4,142.5,157.1,185,263,249.9,217.5,393.6,365.6,265.3,698.5,905.7,396.7,383.3,336.4,152.9,660.6,204.1,307.6,331.5,455.7,533.1,36.2,300.5,228.9,-21.1,183.6,234.9,90.6,642.3,496.9,622.7,871.8,471.4,241.3,822.8,549.6,261.3,400.5,268.1,667.1,329.4,148.6,25.5,187.9,-33.1,734.5,572.3,1132.7,378.8,675,564.4,236.1,169.9,925.5,298.2,434.3,288.7,527.8,649.5,-62.2,131.1,155.1,278.4,66.4,572,503.3,823.1,835.6,270.6,368.9,478.9,80.8,-19.1,666.3,1066.4,96.6,262.3,484.6,937.5,143.3,736.8,158,60.4,-84,994.7,1100.6,624.7,433,265.5,417.4,34.3,272.8,130.8,-30.6,139.4,601.1,866.8,288.6,102.8,646.9,544.5,1176,463.9,723.5,62.7,1142.8,168.6,90.6,925.7,178.3,988.3,129.3,98.8,486.2,23.4,76,-6.7,613.7,398,275.9,11.1,420.1,51.3,-33.8,458.6,856.7,520.5,785.3,136.2,594.2,361.1,406,533.4,647.3,-27.1,619.5,342.8,1063.5,575,101,37.3,139.5,45.6,627.3,6.8,599.7,29,150.8,121.6,220.3,48.6,93,785.7,187.7,323.5,16.3,97.7,211.2,166,305,21.8,477.9,367.3,469.4,220.1,-34.4,-83.1,-11.8,-18.6,684.6,616,98.9,698.4,1256.8,-99.8,-136.6,1,531.7,508.5,651.2,740.3,572,504.3,-303.6,1014.8,1003.1,1160.7,446.4,75.9,804.7,-188,-41.5,-20.5,558.8,-56.8,-539,-61.1,34.8,-75.9,-186.7,60.6,-88.6,-133.4,51.4,774.1,97.1,191.5,3.8,-275.8,-142.3,-447.8,734.7,150.7,213.4,40.7,-354.9,201.8,-182.8,117.4,-163,-177.1,-205.3,-354.6,-645.4,1061.3,242.5,142.7,-188,-360.8,988.9,652.9,649.6,-91.6,100.4,-424.4,172.2,-391.2,-599.8,-63.3,-161.6,-188.7,-35.5,535.6,182.7,403.2,-627.9,-52.1,9.6,-91.9,93.9,22.6,39.8,-371.6,-21.9,-253.5,464.7,-77,-258.1,328.9,585.4,24.6,-690.9,561.3,97.6,-441.6,-568.3,924.9,745.3,211.7,902.1,879.7,-251,-223.8,585.6,-121.1,-403.5,1169.8,342.4,175.9,-303.1,-285.6,-166,788.3,86.9,-191.6,736.2,-120.8,-103.3,-292.5,-68.1,-423.8,-134.1,-262.3,-860.1,192.1,-521.7,157.7,-572,241.5,-411.2,494.6,667,21.7,-518,264.9,324.6,529.4,974.2,947.3,1109.8,244.1,346.6,594.4,489.5,-459.7,-508.6,563.3,1061,-262.9,511.4,500.5,1033.2,1085.8,-208.1,549.6,-361,-182.1,-77.4,-389.5,-665.7,135.4,948.7,421.9,6.7,-116,1210,470.3,646.8,533.6,463.8,974.7,951.7,622.9,648.9,-457.2,-382.8,-455.9,-499.8,-174.7,-141.2,49.5,-143.3,-64.5,355,-459.7,-748.7,-48.1,-101.6,778.4,780.7,-580.6,253.3,685.3,-260.9,247.6,-519.4,-191.5,639.1,39.8,-195.7,-430.7,120.8,16.8,102.3,-307.8,373.7,-109.7,-510,767.7,156.8,485.5,61.4,273.5,310.5,209.3,149.2,246.3,-324.8,-631.9,761.3,233.9,-370.5,-413.7,550,938.1,580.2,443.3,-556.2,-647.7,415.8,538.6,-663,-224.8,385.3,-132.9,-554.7,-227,368.9,-418.3,-612.3,14.7,-31,216.5,930.2,326,-1030.5,119.7,704.1,677.2,111.6,438.6,-159.5,-493.8,-611.6,109.9,-775.4,613.1,579.4,456.3,935.4,-636.5,929.3,773.2,-282.5,833.5,1150.6,56,1103.2,-115.9,-106.3,-145.4,-845.1,-743.4,268.5,390.4,1184.2,-490.1,-312.8,-118.3,78.4,719.8,-362.1,-425.8,-985.8,-335.5,308.2,-428.9,-928.5,-681.7,613.7,418.1,963,-1065.6,-553.5,-161.6,426.3,-5.3,-279.9,-144.7,20.8,-267.1,-769,313.3,294.9,-525.1,50.3,526.5,230.5,-376.1,-322.5,-140.4,268.5,-567.5,-167.6,-668.7,140.5,429.4,527.8,-345.1,-412.2,-311.3,-83.6,50.5,-876.6,-1136.2,368.7,-348.9,-819,847.7,-85.7,-297.4,821.5,-1020.1,23.3,-30.3,-537.1,-193.1,-51.4,177.7,735.5,140.2,-719.8,-635.5,-781,-265.2,427.5,368.9,-601.2,-296.4,-633.1,876,-34,1038.7,-427.6,-100.6,-817.3,510.5,-398.7,-1116.1,-375.1,-369.2,763.9,559.4,-657,811.9,-226.4,-86.2,-827.7,-234.7,-95.5,-302.1,-917.6,-820.3,-169.4,417.2,419.1,679.8,-246.7,425.4,-146.9,-468.5,-37.7,567.5,785.9,414.9,1056.7,-797.9,-406.2,-715.2,-418.5,370.3,368.3,-493.7,249.5,197.6,-925,-875.1,-189.7,-191.5,-644.3,-233.7,-229.1,-474.7,-557.2,-642.3,-216.4,-447.2,-841.4,-323,-180.7,648.7,-435.9,-151.3,218.7,838.8,-378.4,423.3,615.8,-710.7,55.2,-358.6,-667.4,-952.3,-280.1,-712.3,-503.6,-109.5,-760.2,-219.6,129.9,112.6,-42.1,-623.6,-521.6,-306.6,871.6,-382.7,-470.6,-569.5,567.3,963.5,-757.8,781.5,-213.4,-918.4,-634.9,-371.7,-353.5,256.4,-53,-527.6,437,327.6,-33.5,532.8,817.9,274,-161.4,-765,-394.8,456.4,-792.5,179.2,739.7,-886.8,-873,-387.5,-606.2,-741.1,-512.6,-464.5,-457.3,-502.2,-822.5,-279.8,161.3,-136.1,-591.4,-367.5,-810.2,-189,-33,-525.3,-957.9,-1147.7,-261.2,-583.2,-210.1,-184.2,-798.7,-517.4,-731.1,-294.2,293.7,-323.4,-354.9,-820.4,1188.2,-534.6,-618.5,-441.9,-422,-269.4,-1181.9,-1238.7,-163.3,-80.7,-220.5,-167,-629.2,-185.3,205.6,-229.3,-256.2,-500.7,-361.4,-142.8,-213.9,1206.6,-453.9,807,314.8,667.8,-616.3,-1037.6,681.1,440.4,-186.4,-486,-417.2,-1148.3,-642.6,-707.5,665,-317.1,-993.1,-474.4,-996.1,284.9,64,-753.5,-749.8,-365.4,-159.6,-519.3,-551.5,-129.6,-76.4,-688.4,1062.8,-307.1,-582.8,-561.7,-639.4,909.1,-742.9,81.7,-872,-718.9,-1094.7,-913,-155.9,-313.4,-167.9,-712,-977.5,-717.7,-130.5,-369.4,-292,-51.2,-686.6,-670.3,-811.6,-31,349.9,-1013.6,-713.8,-494.7,-172.2,-102.1,-131.9,-50.4,268.7,489.3,-529.6,-687.5,-104.3,-394.8,-296.5,-846.5,71.6,-733.1,-487.1,-525.1,-39.6,202.2,-332.3,-908.9,-872.8,-768.6,-377.1,-262.5,1086.8,-706.8,-792.9,-758.5,-608.9,-57.8,345.5,-515.5,-1137.8,-872.7,193.3,-226,20.6,-833.7,-734.3,95.4,-837.6,-1076.2,-1051.2,-275.8,280.5,-881.6,-69.2,-438.7,-1261,-96.4,-30.9,91.2,-479.9,323.5,-342.3,-46.1,-331.2,-523.3,724.4,445.8,379,-134.7,-262.3,1007.4,-998.8,134.2,-793,-512.1,-61,-1009,168.4,-736.8,-330,-942.7,-1193.7,-1047.7,-395.9,502,296.8,-679.9,-258.5,45.6,280.2,-836.4,-39.5,-886.7,-36.2,-1e3,-595.4,-164.7,-726.1,-1112.5,-204.7,-8,406.1,321.6,370.8,-666.9,-148,-655.5,537.2,-352.9,-437.8,169.7,249.1,-595.4,996.7,1181.3,105.1,-278.1,-936.5,-493.6,-1002.9,-285.5,-250.3,-946.7,10.3,-207.5,-288.2,-634.3,513.1,-198.4,-351.7,-1079.7,836.5,-14.7,387.2,814.8,-103.2,337.8,-244.5,-641.5,-101.7,39.5,-221.7,-141.1,-206.1,-543.1,-184.1,-583,-1185,-1155.4,-1280.6,189.7,448.2,-456.6,-363.1,-760.2,489.3,-954.2,190.1,-602.1,-738.7,-197.6,-658.8,170,216.6,-907,-1255.4,50.9,-223,-232.2,826.3,336.3,440.4,-773.5,-805.4,-676.2,-900.9,-1051.9,-1025.5,709.3,164.6,-22.2,795.6,-580.4,-2.8,-1111.7,-422.8,-946.3,-844.4,186.6,-33.4,.2,759.3,-350,-610.9,264.9,-623.4,-725.2,-1160.5,-720.2,324.2,311.2,-1190.5,-1052.5,-552.8,-989.6,-230.1,-592.9,-5.2,-768.9,-886.2,-954.1,-554.5,88.6,254.9,117.3,-873.9,-372.4,-578.4,163.5,-693.9,-529.3,-898.7,-706.1,416.2,291.8,853.8,219.5,103.3,-493.6,89.9,30.8,-840.2,-782,-509.2,-113.5,-807,-584.9,833.8,-84.1,205.3,-715.8,-993.2,-1127.1,648.4,21.2,157.4,-1002.9,-224.9,-1105.7,1031.7,-540.7,396,-479,334.8,-459.3,-195,-887.5,-408.3,-1176.6,-198.8,1025.5,-1014.8,1111.5,-1288.6,-519,-279.1,-436.7,-76.7,-829.8,-1044.1,-371.8,1006.1,36.3,76.6,-618.3,-264.5,-676.4,-1043.8,-1112.5,-637.9,-654.1,-811.7]};let d=null;const S=()=>d||(d=U(w,L)),s=e=>e<0?`${-e} BCE`:e<1e3?`${e} CE`:String(e),g=e=>e.toLocaleString("en-US"),C=50,B=e=>e.status==="U"||e.proved!==null&&e.proved-e.year>=C,f=e=>e.status==="U"?`since ${s(e.year)}`:e.proved!==null?`from ${s(e.year)} to ${s(e.proved)}`:null,b=e=>f(e)?`${e.name}${e.name.endsWith("?")?" Open":": open"} ${f(e)}`:`${e.name}, ${s(e.year)}`,M={core:{title:"the core",fits:e=>e.heaviest,say:e=>`${e.name}: ${g(e.mass)} of the other ${g(e.total-1)} trace back to it`},central:{title:"a central node",fits:e=>B(e)&&e.lines>=4&&e.gap<180,say:b},peripheral:{title:"a peripheral node",fits:e=>e.status==="U"&&e.out>=.5&&e.lines<=2,say:b},frontier:{title:"a frontier node",fits:e=>e.status==="A"&&e.out>=.75&&e.mass===0&&e.lines<=2,say:e=>`${e.name}: introduced in ${s(e.year)}`}},K=[{id:"count",kind:"core"},{id:"rh",kind:"central"},{id:"oddperfect",kind:"peripheral"},{id:"e8_pfa",kind:"frontier"}];function G(e=K,r=S()){const n=r.frames[r.frames.length-1],p=r.nodes.length,m=new Array(p).fill(0),u=r.nodes.map(()=>[]);for(const[i,o]of r.edges)m[i]++,m[o]++,u[i].push(o),u[o].push(i);const A=i=>{const o=u[i].map(a=>Math.atan2(n.y[a]-n.y[i],n.x[a]-n.x[i])).sort((a,t)=>a-t);return o.length<2?360:Math.max(...o.map((a,t)=>(o[(t+1)%o.length]-a+2*Math.PI)%(2*Math.PI)||2*Math.PI))*180/Math.PI},k=Math.max(...n.x.map((i,o)=>Math.hypot(i,n.y[o]))),q=Math.max(...n.mass);return e.map(({id:i,kind:o})=>{const a=r.nodes.findIndex(x=>x.id===i);if(a<0)throw new Error(`field: a label points at "${i}", which is not on the map`);const t=M[o];if(!t)throw new Error(`field: a label calls "${i}" a "${o}", which is not a kind of example`);const l=r.nodes[a],h={name:l.name,year:l.year,status:l.status,proved:l.proved,mass:n.mass[a],lines:m[a],gap:A(a),out:Math.hypot(n.x[a],n.y[a])/k,heaviest:n.mass[a]===q,total:p};return{id:i,kind:o,title:t.title,text:t.say(h),fits:t.fits(h)}})}export{M as KINDS,K as PICK,S as model,G as notes};
