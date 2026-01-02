-- CreateTable
CREATE TABLE "_PatientProfileToProfessionalProfile" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_PatientProfileToProfessionalProfile_AB_unique" ON "_PatientProfileToProfessionalProfile"("A", "B");

-- CreateIndex
CREATE INDEX "_PatientProfileToProfessionalProfile_B_index" ON "_PatientProfileToProfessionalProfile"("B");

-- AddForeignKey
ALTER TABLE "_PatientProfileToProfessionalProfile" ADD CONSTRAINT "_PatientProfileToProfessionalProfile_A_fkey" FOREIGN KEY ("A") REFERENCES "patient_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PatientProfileToProfessionalProfile" ADD CONSTRAINT "_PatientProfileToProfessionalProfile_B_fkey" FOREIGN KEY ("B") REFERENCES "professional_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
