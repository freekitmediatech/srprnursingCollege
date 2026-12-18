import Link from "next/link";
import { programs, feeStructure, type Program } from "@/data/programs";
import { faculty, departments } from "@/data/faculty";
import { leadership } from "@/data/leadership";
import { clinicalTraining, studentDevelopment, recognitionDocs } from "@/data/campus";
import { site } from "@/data/site";
import { EnquiryForm, FacilityFilterGrid, ProgramFilterList } from "./Interactive";

export const tba = (v: string | null) => v ?? "To be announced";

export function Facts({ items }: { items: { label: string; value: string | null }[] }) {
  return (
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd>{tba(i.value)}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProgramList() {
  return <ProgramFilterList />;
}

export function ProgramDetail({ program }: { program: Program }) {
  return (
    <>
      <div className="mb-2">
        <span className={program.status === "verified" ? "badge badge-ok" : "badge badge-draft"}>
          {program.category} · {program.status === "verified" ? "Approved" : "Pending regulatory confirmation"}
        </span>
      </div>
      <Facts
        items={[
          { label: "Duration", value: program.duration },
          { label: "Eligibility", value: program.eligibility },
          { label: "Approved Intake / Seats", value: program.seats },
          { label: "Tuition Fee", value: program.tuitionFee },
          { label: "Affiliated University", value: program.affiliatedUniversity ?? site.affiliatedUniversity },
          { label: "Regulatory Recognition", value: program.recognition },
          { label: "Academic Session", value: program.academicSession },
          { label: "Admission Procedure", value: program.admissionProcedure },
        ]}
      />
      <div className="actions mt-3">
        <Link className="btn-ed btn-dark" href="/contact#enquiry">Enquire about {program.name}</Link>
        {program.brochureUrl ? (
          <a className="btn-ed" href={program.brochureUrl} target="_blank" rel="noreferrer">
            Download Syllabus / Brochure
          </a>
        ) : (
          <Link className="btn-ed" href="/admissions">View Fee Structure &amp; Admissions</Link>
        )}
      </div>
    </>
  );
}

export function AboutSections() {
  return (
    <>
      <section className="page-section">
        <h2 className="sub-heading mb-2">Institution Overview</h2>
        <Facts
          items={[
            { label: "Registered Name", value: site.registeredName ?? site.name },
            { label: "Year of Establishment", value: site.establishedYear },
            { label: "Trust / Society", value: site.trustName },
            { label: "Affiliated University", value: site.affiliatedUniversity },
          ]}
        />
      </section>

      <section className="page-section">
        <h2 className="sub-heading mb-2">Vision, Mission &amp; Core Values</h2>
        <div className="grid-2">
          <article className="card-soft">
            <p className="eyebrow">Vision</p>
            <p>{leadership.vision ?? "Institutional vision statement to be published upon management approval."}</p>
            {leadership.longTermVision && <p className="muted mt-1">{leadership.longTermVision}</p>}
          </article>
          <article className="card">
            <p className="eyebrow">Mission</p>
            <ul style={{ paddingLeft: "18px", display: "grid", gap: "8px" }}>
              {leadership.mission.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </article>
        </div>
        <div className="grid-2 mt-2">
          {leadership.coreValues.map((val) => (
            <div key={val} className="card" style={{ padding: "18px 22px" }}>
              <strong>{val}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2 className="sub-heading mb-2">Management &amp; Leadership</h2>
        <p className="muted mb-2">
          Profiles, qualifications, photographs, and messages from the leadership team will appear here once verified.
        </p>
        <div className="grid-2">
          {leadership.keyLeaders.map((leader) => (
            <article key={leader.id} className="card">
              <div className="card-head">
                <div className="portrait">
                  {leader.photo ? (
                    <img src={leader.photo.src} alt={leader.photo.alt} />
                  ) : (
                    <span>{leader.role.slice(0, 2).toUpperCase()}</span>
                  )}
                </div>
                <div>
                  <span className="badge badge-ok">{leader.role}</span>
                  <h3 className="mt-1">{leader.name ?? "To be announced"}</h3>
                  <p className="muted" style={{ fontSize: "14px" }}>
                    {leader.qualification ?? "Qualifications pending"}
                  </p>
                </div>
              </div>
              {leader.bio && <p>{leader.bio}</p>}
              {leader.message && (
                <blockquote className="notice">“{leader.message}”</blockquote>
              )}
            </article>
          ))}
        </div>

        {leadership.managementMembers.length > 0 && (
          <div className="mt-3">
            <h3 className="mb-2">Governing &amp; Management Members</h3>
            <div className="grid-3">
              {leadership.managementMembers.map((m) => (
                <div key={m.name} className="card">
                  <strong>{m.name}</strong>
                  <span className="muted" style={{ fontSize: "14px" }}>{m.designation}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export function AdmissionsSections() {
  return (
    <section className="page-section">
      <h2 className="sub-heading mb-2">Fee Structure &amp; Financial Information</h2>
      <p className="muted mb-2">
        Academic Session: {feeStructure.academicYear ?? "To be announced"}. Official fee notifications are published prior to counselling.
      </p>

      <div className="table-wrap mb-2">
        <table className="data-table">
          <thead>
            <tr>
              <th>Programme</th>
              <th>Category</th>
              <th>Duration</th>
              <th>Tuition Fee</th>
            </tr>
          </thead>
          <tbody>
            {programs.map((p) => (
              <tr key={p.slug}>
                <td><Link href={`/programmes/${p.slug}`}><strong>{p.name}</strong></Link></td>
                <td>{p.category}</td>
                <td>{tba(p.duration)}</td>
                <td>{tba(p.tuitionFee)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-wrap mb-2">
        <table className="data-table">
          <thead>
            <tr>
              <th>Fee Component</th>
              <th>Amount</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {feeStructure.charges.map((c) => (
              <tr key={c.item}>
                <td><strong>{c.item}</strong></td>
                <td>{tba(c.amount)}</td>
                <td className="muted">{c.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid-2">
        <article className="card">
          <h3>Scholarships</h3>
          <p className="muted">{feeStructure.scholarships ?? "State government, post-matric, and institutional scholarship details to be announced."}</p>
        </article>
        <article className="card">
          <h3>Installments &amp; Payment Options</h3>
          <p className="muted">{feeStructure.paymentOptions ?? "Semester/annual installment schedules and accepted payment modes to be announced."}</p>
        </article>
      </div>
    </section>
  );
}

export function FacultySection() {
  return (
    <>
      <section className="page-section">
        <h2 className="sub-heading mb-2">Academic Departments</h2>
        <div className="grid-3">
          {departments.map((dept) => (
            <div key={dept} className="card" style={{ padding: "20px 22px" }}>
              <strong>{dept}</strong>
              <span className="muted" style={{ fontSize: "14px" }}>
                HOD &amp; Faculty: {faculty.filter((f) => f.department === dept).length || "To be announced"}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2 className="sub-heading mb-2">Teaching Faculty</h2>
        {!faculty.length ? (
          <div className="notice">
            Verified faculty profiles—including photographs, qualifications, specialisations, designations, and teaching experience—will be published here once received from management.
          </div>
        ) : (
          <div className="grid-2">
            {faculty.map((f) => (
              <article key={`${f.name}-${f.department}`} className="card">
                <div className="card-head">
                  <div className="portrait">
                    {f.photo ? <img src={f.photo.src} alt={f.photo.alt} /> : <span>{f.name.slice(0, 2).toUpperCase()}</span>}
                  </div>
                  <div>
                    {f.isHod && <span className="badge badge-ok">Head of Department</span>}
                    <h3 className="mt-1">{f.name}</h3>
                    <p className="muted" style={{ fontSize: "14px" }}>{f.designation} · {f.department}</p>
                  </div>
                </div>
                <p style={{ fontSize: "15px" }}><strong>Qualification:</strong> {f.qualification}</p>
                {f.specialization && <p style={{ fontSize: "15px" }}><strong>Specialisation:</strong> {f.specialization}</p>}
                {f.experience && <p className="muted" style={{ fontSize: "14px" }}>Experience: {f.experience}</p>}
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export function CampusSection() {
  return (
    <>
      <section className="page-section">
        <h2 className="sub-heading mb-2">Campus &amp; Laboratory Facilities</h2>
        <p className="muted mb-2">
          Core nursing laboratories, paramedical training spaces, and residential facilities tracked for verification.
        </p>
        <div className="grid-3 mb-2">
          <div className="photo-frame">
            <img src={site.images.nursingLab.src} alt={site.images.nursingLab.alt} />
          </div>
          <div className="photo-frame">
            <img src={site.images.paramedicalLab.src} alt={site.images.paramedicalLab.alt} />
          </div>
          <div className="photo-frame">
            <img src={site.images.campusLife.src} alt={site.images.campusLife.alt} />
          </div>
        </div>
        <FacilityFilterGrid />
      </section>

      <section className="page-section">
        <h2 className="sub-heading mb-2">Hospital &amp; Clinical Training</h2>
        <Facts
          items={[
            { label: "Associated Hospital", value: clinicalTraining.hospitalName },
            { label: "Hospital Address", value: clinicalTraining.hospitalAddress },
            { label: "Affiliation / Agreement", value: clinicalTraining.affiliationType },
            { label: "Bed Capacity", value: clinicalTraining.bedCapacity },
            { label: "Training Arrangements", value: clinicalTraining.trainingArrangements },
            { label: "Internship Details", value: clinicalTraining.internshipDetails },
          ]}
        />
        <div className="card-soft mt-3">
          <h3>Practical Training Departments</h3>
          <div className="grid-3 mt-1">
            {clinicalTraining.departments.map((d) => (
              <div key={d} style={{ fontSize: "15px" }}>• {d}</div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function StudentLifeSection() {
  return (
    <section className="page-section">
      <h2 className="sub-heading mb-2">Student Development &amp; Campus Life</h2>
      <div className="grid-2">
        {studentDevelopment.map((item) => (
          <article key={item.title} className="card">
            <h3>{item.title}</h3>
            <p className="muted">{item.detail ?? item.fallback}</p>
          </article>
        ))}
      </div>

      <div className="mt-3">
        <h2>Major Achievements</h2>
        {site.highlights.achievements.length === 0 ? (
          <div className="notice">
            Student and institutional achievements, university ranks, and community health milestones will be updated here.
          </div>
        ) : (
          <ul className="rows">
            {site.highlights.achievements.map((a) => (
              <li key={a.title}>
                <strong>{a.year} — {a.title}</strong>
                <p className="muted">{a.detail}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function RecognitionSection() {
  return (
    <section className="page-section">
      <h2 className="sub-heading mb-2">Regulatory Approvals &amp; Official Documents</h2>
      <p className="muted mb-2">
        Copies of institutional registration, university affiliation, and Nursing / Paramedical Council permissions will be linked below once uploaded.
      </p>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Issuing Authority</th>
              <th>Reference No.</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recognitionDocs.map((doc) => (
              <tr key={doc.title}>
                <td>
                  <strong>{doc.title}</strong>
                  {doc.fileUrl && (
                    <div className="mt-1">
                      <a href={doc.fileUrl} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
                        View document
                      </a>
                    </div>
                  )}
                </td>
                <td className="muted">{doc.authority}</td>
                <td>{tba(doc.referenceNumber)}</td>
                <td>
                  <span className={doc.status === "Verified" ? "badge badge-ok" : "badge badge-draft"}>
                    {doc.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ContactSection() {
  const c = site.contact;
  return (
    <section className="page-section">
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div>
          <h2 className="sub-heading mb-2">Official Contact Details</h2>
          <Facts
            items={[
              { label: "Official Phone", value: c.phone },
              { label: "Admission Enquiry", value: c.admissionPhone },
              { label: "WhatsApp", value: c.whatsapp },
              { label: "Email", value: c.email },
              { label: "Campus Address", value: c.address },
              { label: "Admission Office Timings", value: c.admissionHours },
              { label: "Campus Visiting Hours", value: c.visitingHours },
            ]}
          />
          <div className="actions mt-3">
            {c.mapsUrl ? (
              <a className="btn-ed btn-dark" href={c.mapsUrl} target="_blank" rel="noreferrer">
                Open in Google Maps
              </a>
            ) : (
              <span className="badge badge-draft">Google Maps location link pending</span>
            )}
          </div>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
