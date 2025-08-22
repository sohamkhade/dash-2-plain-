"use client";
import LineChart from "@/components/Charts/LineChart";
import MainLayout from "@/layouts/MainLayout";
import React from "react";

const ServicesPage = () => {
    return <MainLayout>
        <div className="mt-2">
        <p className="text-2xl text-center "> Welcome, to the Services Page</p>
        <LineChart />
      </div>
    </MainLayout>
}

export default ServicesPage;