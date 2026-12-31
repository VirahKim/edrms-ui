"""Ten more sample documents for testing the EDRMS: five from the Ministry (outgoing and internal) and five from outside.
All names, references and figures are fictional; every page carries a 'sample document' footer."""
import contextlib, io, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
with contextlib.redirect_stdout(io.StringIO()):
    from make_samples import make, TO_PS, mm

MOH = 'Ministry of Health (sample)'
MOH_ADDR = 'State Department for Medical Services  ·  Afya House, Cathedral Road  ·  P.O. Box 30016 – 00100, Nairobi'
L = []
# ---------- From the Ministry ----------
L.append(make('10-MOH-Circular-Use-of-EDRMS.pdf', MOH, MOH_ADDR, 'MOH/SDMS/CIRC/2026/12', '1 December 2026',
    'To: All Heads of Directorates, Departments and Units',
    'Registration of All Correspondence in the EDRMS',
    ['With effect from 4 January 2027, all incoming and outgoing correspondence of the State Department shall be registered in the Electronic Document and Records Management System (EDRMS) before it is acted on.',
     'Registry officers shall stamp, scan and register every letter on the day it is received. Marking officers shall mark letters in the system, and action officers shall minute and return files through the system within ten working days, as set out in the Service Charter.',
     'Paper files shall continue to move, but every movement shall be recorded on the Physical File Register. Officers going on leave shall set an out-of-office stand-in.',
     'Heads of Directorates are requested to bring this circular to the attention of all officers.'],
    ('Vera Wambui (sample signatory)', 'Principal Secretary'), kind='circular'))
L.append(make('11-MOH-Memo-Work-Plans-Q3.pdf', MOH, MOH_ADDR + '  ·  Internal memo', 'MOH/SDMS/PLN/MEMO/2026/88', '3 December 2026',
    'To: All Heads of Departments<br/>From: Principal Secretary<br/>Through: Director General for Health',
    'Submission of Third Quarter Work Plans',
    ['Departments are requested to submit their work plans for January to March 2027 by Friday, 18 December 2026.',
     ('table', [['Section', 'What to include'], ['Targets', 'Quarterly targets drawn from the annual performance contract'],
                ['Budget', 'Activities and their cost, by source of funds'], ['Risks', 'Risks to delivery and how they will be managed']], [40 * mm, 126 * mm]),
     'Submit the work plan as a memo through the EDRMS to the Office of the Principal Secretary.'],
    ('Vera Wambui (sample signatory)', 'Principal Secretary'), kind='internal memo'))
L.append(make('12-MOH-Reply-Kilima-Cold-Chain.pdf', MOH, MOH_ADDR, 'MOH/SDMS/NVIP/2026/314', '5 December 2026',
    'The County Executive Committee Member – Health<br/>Kilima County Government<br/>P.O. Box 214 – 20300<br/>KILIMA TOWN',
    'Your Request for Cold Chain Equipment',
    ['We acknowledge receipt of your letter Ref. KLM/CDH/VOL.4/77 dated 17 November 2026.',
     'The State Department has allocated three solar direct-drive refrigerators and two ice-lined refrigerators to Kilima County from the national stock. The equipment will be delivered to the county vaccine store by 20 December 2026.',
     'Kindly nominate a cold chain officer to receive and install the equipment, and return the signed delivery notes to the National Vaccines and Immunization Programme.'],
    ('Virah Creates (sample signatory)', 'Head, National Vaccination Services'), cc=['Director General for Health', 'County Pharmacist, Kilima County']))
L.append(make('13-MOH-Deployment-of-Contract-Nurses.pdf', MOH, MOH_ADDR, 'MOH/HRM/DEP/2026/57', '7 December 2026',
    'The Chief Executive Officer<br/>Mwangaza Teaching and Referral Hospital<br/>P.O. Box 1900 – 40100<br/>MWANGAZA',
    'Deployment of Contract Nurses',
    ['Further to your quarterly report Ref. MTRH/ADM/QR/2026/3, the State Department has deployed twelve nurses to your hospital under the 2026 contract scheme, as listed below.',
     ('table', [['P/NO', 'Name', 'Cadre', 'Report by'], ['2546350', 'Aisha Mohamed', 'Nursing Officer III', '4 Jan 2027'], ['2546351', 'Brian Odhiambo', 'Nursing Officer III', '4 Jan 2027'],
                ['2546352', 'Cynthia Chebet', 'Nursing Officer III', '4 Jan 2027'], ['2546353', '…and nine others', 'See attached list', '']], [26 * mm, 56 * mm, 50 * mm, 34 * mm]),
     'Please confirm the officers on reporting and open personnel records for each of them.'],
    ('Peter Njoroge (sample signatory)', 'Director, Human Resource Management & Development')))
L.append(make('14-MOH-Memo-Tender-Evaluation-Committee.pdf', MOH, MOH_ADDR + '  ·  Internal memo', 'MOH/SCM/TEC/MEMO/2026/19', '9 December 2026',
    'To: Head, ICT; Head, Public Communication; Head, National Vaccination Services<br/>From: Head, Supply Chain Management',
    'Appointment to the Tender Evaluation Committee',
    ['You have been appointed to the evaluation committee for Tender No. MOH/SDMS/T/014/2026–2027 for the supply of vaccine carriers and cold boxes.',
     'The committee will sit on 15 and 16 December 2026 at 9.00 a.m. in the Board Room, 4th Floor, Afya House. Please sign the declaration of confidentiality before the first sitting.'],
    ('Mercy Achieng (sample signatory)', 'Head, Supply Chain Management Services'), kind='internal memo'))
# ---------- From outside the Ministry ----------
L.append(make('15-Taifa-Medical-Supplies-Delivery-Schedule.pdf', 'Taifa Medical Supplies Agency (sample)', 'Industrial Area, Enterprise Road  ·  P.O. Box 47715 – 00100, Nairobi  ·  orders@taifa-msa.example', 'TMSA/DIST/2026/902', '2 December 2026', TO_PS,
    'Vaccine Delivery Schedule – January 2027',
    ['We forward the vaccine delivery schedule to the regional stores for January 2027.',
     ('table', [['Region', 'Vaccines', 'Doses', 'Delivery date'], ['Coast', 'Pentavalent, Measles–Rubella', '84,000', '6 Jan 2027'],
                ['Lake', 'Pentavalent, BCG', '96,500', '8 Jan 2027'], ['Rift Valley', 'Measles–Rubella, OPV', '112,000', '11 Jan 2027'], ['Central', 'BCG, OPV', '61,200', '13 Jan 2027']], [36 * mm, 64 * mm, 26 * mm, 40 * mm]),
     'Kindly confirm that the regional stores have enough cold chain space to receive these quantities.'],
    ('Samuel Mwangi', 'Head of Distribution'), cc=['Head, National Vaccination Services']))
L.append(make('16-Bahari-County-Specialist-Doctors-Request.pdf', 'Bahari County Government – Department of Health (sample)', 'County Headquarters  ·  P.O. Box 90 – 80100, Bahari  ·  health@bahari.example', 'BCG/HLTH/2026/211', '4 December 2026', TO_PS,
    'Request for Deployment of Specialist Doctors',
    ['Bahari County Referral Hospital has no resident anaesthetist or paediatrician since the transfer of the two specialists in October 2026. Emergency cases are referred over 200 kilometres.',
     'We request the deployment of one anaesthetist and one paediatrician for at least six months while the county recruits.'],
    ('Dr. Halima Said', 'County Chief Officer – Health')))
L.append(make('17-Kilima-PSB-Transfer-of-Personnel-File.pdf', 'Kilima County Public Service Board (sample)', 'P.O. Box 214 – 20300, Kilima Town  ·  psb@kilima.example', 'KLM/PSB/TR/2026/44', '8 December 2026',
    'The Head of HR Records<br/>State Department for Medical Services<br/>P.O. Box 30016 – 00100<br/>NAIROBI',
    'Transfer of Personnel File – Grace Wanjiku, P/NO 2398817',
    ['Following the transfer of Ms. Grace Wanjiku, Clinical Officer, P/NO 2398817, from Kilima County to the State Department with effect from 1 December 2026, we forward her personnel file.',
     'The file has two volumes and includes the PSC 2 form, letter of first appointment, confirmation letter and the last two performance appraisals. Kindly acknowledge receipt.'],
    ('Joseph Kamau', 'Secretary/CEO, County Public Service Board'), cc=['Grace Wanjiku']))
L.append(make('18-Linda-Afya-Insurance-Claims-Reconciliation.pdf', 'Linda Afya Insurance Ltd (sample)', 'Linda Towers, Upper Hill  ·  P.O. Box 61220 – 00200, Nairobi  ·  claims@lindaafya.example', 'LAI/CLM/2026/1530', '10 December 2026', TO_PS,
    'Reconciliation of Medical Claims – July to September 2026',
    ['We forward the statement of medical claims for civil servants for the quarter July to September 2026 for reconciliation.',
     ('table', [['Month', 'Claims', 'Amount (KES)', 'Disputed'], ['July', '1,204', '18,440,500', '12'], ['August', '1,318', '20,105,200', '9'], ['September', '1,157', '17,890,000', '15']], [36 * mm, 30 * mm, 50 * mm, 30 * mm]),
     'Please nominate an officer to meet our team to settle the disputed claims by 15 January 2027.'],
    ('Esther Mutiso', 'Manager, Public Sector Claims'), kind='statement'))
L.append(make('19-Tumaini-CHV-Network-Stipend-Review.pdf', 'Tumaini Community Health Volunteers Network (sample)', 'Kariokor, Room 12  ·  P.O. Box 5521 – 00100, Nairobi  ·  info@tumaini-chv.example', 'TCHVN/2026/17', '11 December 2026', TO_PS,
    'Request for Review of Community Health Volunteer Stipends',
    ['The Network represents about 3,000 community health volunteers in eleven counties. We request a review of the monthly stipend, which has not changed since 2024.',
     'We also request that stipends be paid on time; volunteers in four counties have not been paid for October and November 2026. We would welcome a meeting to discuss these matters.'],
    ('Rose Achola', 'Chairperson')))
print('\n'.join(L))
