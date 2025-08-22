"use client";
import FormDiv from "@/components/Forms/Form";
import MainLayout from "@/layouts/MainLayout";
import React from "react";

const ContactPage = () => {
  return (
    <MainLayout>
      <div className="mt-2">
        <p className="text-2xl text-center"> Welcome, to the Contact Page</p>
        <FormDiv />
      </div>
    </MainLayout>
  );
};

export default ContactPage;
