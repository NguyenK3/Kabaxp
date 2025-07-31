import {Button, Image} from "@heroui/react";
import {motion} from "motion/react";
import Link from "next/link";
import activecampaign from "@/assets/section-logo/activecampaign.png"
import adsense from "@/assets/section-logo/adsense.png"
import aha from "@/assets/section-logo/aha.png"
import airtable from "@/assets/section-logo/airtable.png"
import algolia from "@/assets/section-logo/algolia.png"
import amazonDynamodb from "@/assets/section-logo/amazon-dynamodb.png"
import amazonRedshift from "@/assets/section-logo/amazon-redshift.png"
import asana from "@/assets/section-logo/asana.png"
import auth0 from "@/assets/section-logo/auth0.png"
import aws from "@/assets/section-logo/aws.png"
import azure from "@/assets/section-logo/azure.png"
import bigquery from "@/assets/section-logo/big-query.png"
import box from "@/assets/section-logo/box.png"
import brex from "@/assets/section-logo/brex.png"
import campaignMonitor from "@/assets/section-logo/campaign-monitor.png"
import chargeBee from "@/assets/section-logo/chargebee.png"
import clickhouse from "@/assets/section-logo/clickhouse.png"
import clickUp from "@/assets/section-logo/clickup.png"
import closeCRM from "@/assets/section-logo/close-crm.png"
import coda from "@/assets/section-logo/coda.png"
import coingecko from "@/assets/section-logo/coingecko.png"
import coinmarketcap from "@/assets/section-logo/coinmarketcap.png"
import confluence from "@/assets/section-logo/confluence.png"
import databricks from "@/assets/section-logo/databricks.png"
import datadog from "@/assets/section-logo/datadog.png"
import docker from "@/assets/section-logo/docker.png"
import dremio from "@/assets/section-logo/dremio.png"
import drift from "@/assets/section-logo/drift.png"
import elasticSearch from "@/assets/section-logo/elasticsearch.png"
import eventbrite from "@/assets/section-logo/eventbrite.png"
import fb from "@/assets/section-logo/fb.png"
import firebase from "@/assets/section-logo/firebase.png"
import flexport from "@/assets/section-logo/flexport.png"
import freshdesk from "@/assets/section-logo/freshdesk.png"
import fullstory from "@/assets/section-logo/fullstory.png"
import googleAnalytics from "@/assets/section-logo/google-analytics.png"
import greenhouseSoftware from "@/assets/section-logo/greenhouse-software.png"
import hubspot from "@/assets/section-logo/hubspot.png"
import intercom from "@/assets/section-logo/intercom.png"
import intergam from "@/assets/section-logo/intergam.png"
import jenkins from "@/assets/section-logo/jenkins.png"
import jira from "@/assets/section-logo/jira.png"
import kissmetrics from "@/assets/section-logo/kissmetrics.png"
import linkedin from "@/assets/section-logo/linkedin.png"
import llm from "@/assets/section-logo/llm.png"
import mailchimp from "@/assets/section-logo/mailchimp.png"
import mariadb from "@/assets/section-logo/mariadb.png"
import marketo from "@/assets/section-logo/marketo.png"
import microsoftTeams from "@/assets/section-logo/microsoft-teams.png"
import mixpanel from "@/assets/section-logo/mixpanel.png"
import mongodb from "@/assets/section-logo/mongodb.png"
import mysql from "@/assets/section-logo/mysql.png"
import notion from "@/assets/section-logo/notion.png"
import paysa from "@/assets/section-logo/paysa.png"
import pinecorne from "@/assets/section-logo/pinecorne.png"
import plaid from "@/assets/section-logo/plaid.png"
import planetScale from "@/assets/section-logo/planetscale.png"
import postgresql from "@/assets/section-logo/postgresql.png"
import posthog from "@/assets/section-logo/posthog.png"
import redis from "@/assets/section-logo/redis.png"
import s3 from "@/assets/section-logo/s3.png"
import salesforce from "@/assets/section-logo/salesforce.png"
import segment from "@/assets/section-logo/segment.png"
import sendgrid from "@/assets/section-logo/sendgrid.png"
import shopify from "@/assets/section-logo/shopify.png"
import slack from "@/assets/section-logo/slack.png"
import snowflake from "@/assets/section-logo/snowflake.png"
import squareOnline from "@/assets/section-logo/square-online-store.png"
import squareSpace from "@/assets/section-logo/squarespace.png"
import stripe from "@/assets/section-logo/stripe.png"
import supabase from "@/assets/section-logo/supabase.png"
import teradata from "@/assets/section-logo/teradata.png"
import switche from "@/assets/section-logo/switche.png"
import timescale from "@/assets/section-logo/timescale.png"
import uservoice from "@/assets/section-logo/uservoice.png"
import vercel from "@/assets/section-logo/vercel.png"
import weaviate from "@/assets/section-logo/weaviate.png"
import webflow from "@/assets/section-logo/webflow.png"
import youtube from "@/assets/section-logo/youtube.png"
import zendesk from "@/assets/section-logo/zendesk.png"
import zohocrm from "@/assets/section-logo/zoho-crm.png"
import {useMemo} from "react";

const LogoMarqueeRow = ({logos, direction = "left", speed = 5}: {
    logos: { src: string; alt: string }[];
    direction?: "left" | "right";
    speed?: number
}) => {
    // const duplicatedLogos = [...logos, ...logos, ...logos.slice(0, logos.length)]
    const duplicatedLogos = useMemo(() => {
        const repeatCount = logos.length < 8 ? 3 : 2;
        return Array(repeatCount).fill(logos).flat();
    }, [logos]);

    const animateX = (direction: 'left' | 'right') => {
        if (direction === 'left') {
            return {x: ['0%', '-25%', '0%']};
        } else {
            return {x: ['-50%', '0%', '-50%']};
        }
    };


    return (
        <div className="relative">
            <motion.div
                initial={{x: 0}}
                className="flex flex-nowrap items-center overflow-hidden justify-center"
                animate={animateX(direction)}
                transition={{
                    repeat: Infinity,
                    repeatType: 'loop',
                    duration: speed,
                    type: 'tween',
                    ease: 'easeInOut',
                    repeatDelay: 2,
                }}
                style={{minWidth: "200%"}}
            >
                {duplicatedLogos.map((logo, index) => (
                    <div key={index} className="flex-shrink-0 px-8 py-5">
                        <Image
                            src={logo.src || "/placeholder.svg"}
                            alt={logo.alt}
                            width={100}
                            height={100}
                            className="object-contain mx-4 hover:grayscale contrast-150 brightness-125 opacity-70 grayscale-0 transition duration-300"
                        />
                    </div>
                ))}
            </motion.div>
        </div>
    )
}

const SectionLogo = () => {

    const containerVariants = {
        hidden: {opacity: 0},
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    }

    const itemVariants = {
        hidden: {opacity: 0, y: 20},
        show: {opacity: 1, y: 0, transition: {duration: 0.6}},
    }

    const allLogos = [
        {src: activecampaign.src, alt: "activecampaign"},
        {src: adsense.src, alt: "adsense"},
        {src: aha.src, alt: "aha"},
        {src: airtable.src, alt: "airtable"},
        {src: algolia.src, alt: "algolia"},
        {src: amazonDynamodb.src, alt: "amazonDynamodb"},
        {src: amazonRedshift.src, alt: "amazonRedshift"},
        {src: asana.src, alt: "asana"},
        {src: auth0.src, alt: "auth0"},
        {src: aws.src, alt: "aws"},
        {src: azure.src, alt: "azure"},
        {src: bigquery.src, alt: "bigquery"},
        {src: box.src, alt: "box"},
        {src: brex.src, alt: "brex"},
        {src: campaignMonitor.src, alt: "campaignMonitor"},
        {src: chargeBee.src, alt: "chargeBee"},
        {src: clickhouse.src, alt: "clickhouse"},
        {src: clickUp.src, alt: "clickUp"},
        {src: closeCRM.src, alt: "closeCRM"},
        {src: coda.src, alt: "coda"},
        {src: coingecko.src, alt: "coingecko"},
        {src: coinmarketcap.src, alt: "coinmarketcap"},
        {src: confluence.src, alt: "confluence"},
        {src: databricks.src, alt: "databricks"},
        {src: datadog.src, alt: "datadog"},
        {src: docker.src, alt: "docker"},
        {src: dremio.src, alt: "dremio"},
        {src: drift.src, alt: "drift"},
        {src: elasticSearch.src, alt: "elasticSearch"},
        {src: eventbrite.src, alt: "eventbrite"},
        {src: fb.src, alt: "fb"},
        {src: firebase.src, alt: "firebase"},
        {src: flexport.src, alt: "flexport"},
        {src: freshdesk.src, alt: "freshdesk"},
        {src: fullstory.src, alt: "fullstory"},
        {src: googleAnalytics.src, alt: "googleAnalytics"},
        {src: greenhouseSoftware.src, alt: "greenhouseSoftware"},
        {src: hubspot.src, alt: "hubspot"},
        {src: intercom.src, alt: "intercom"},
        {src: intergam.src, alt: "intergam"},
        {src: jenkins.src, alt: "jenkins"},
        {src: jira.src, alt: "jira"},
        {src: kissmetrics.src, alt: "kissmetrics"},
        {src: linkedin.src, alt: "linkedin"},
        {src: llm.src, alt: "llm"},
        {src: mailchimp.src, alt: "mailchimp"},
        {src: mariadb.src, alt: "mariadb"},
        {src: marketo.src, alt: "marketo"},
        {src: microsoftTeams.src, alt: "microsoftTeams"},
        {src: mixpanel.src, alt: "mixpanel"},
        {src: mongodb.src, alt: "mongodb"},
        {src: mysql.src, alt: "mysql"},
        {src: notion.src, alt: "notion"},
        {src: paysa.src, alt: "paysa"},
        {src: pinecorne.src, alt: "pinecorne"},
        {src: plaid.src, alt: "plaid"},
        {src: planetScale.src, alt: "planetScale"},
        {src: postgresql.src, alt: "postgresql"},
        {src: posthog.src, alt: "posthog"},
        {src: redis.src, alt: "redis"},
        {src: s3.src, alt: "s3"},
        {src: salesforce.src, alt: "salesforce"},
        {src: segment.src, alt: "segment"},
        {src: sendgrid.src, alt: "sendgrid"},
        {src: shopify.src, alt: "shopify"},
        {src: slack.src, alt: "slack"},
        {src: snowflake.src, alt: "snowflake"},
        {src: squareOnline.src, alt: "squareOnlineStore"},
        {src: squareSpace.src, alt: "squareSpace"},
        {src: stripe.src, alt: "stripe"},
        {src: supabase.src, alt: "supabase"},
        {src: teradata.src, alt: "teradata"},
        {src: switche.src, alt: "switche"},
        {src: timescale.src, alt: "timescale"},
        {src: uservoice.src, alt: "uservoice"},
        {src: vercel.src, alt: "vercel"},
        {src: weaviate.src, alt: "weaviate"},
        {src: webflow.src, alt: "webflow"},
        {src: youtube.src, alt: "youtube"},
        {src: zendesk.src, alt: "zendesk"},
        {src: zohocrm.src, alt: "zohocrm"}
    ]

    // Chia các logo thành 5 hàng để luân phiên hướng chuyển động
    const logosPerInitialRow = 15 // Tăng số lượng để đảm bảo đủ nội dung cho vòng lặp liền mạch
    const row1 = allLogos.slice(0, logosPerInitialRow)
    const row2 = allLogos.slice(logosPerInitialRow, logosPerInitialRow * 2)
    const row3 = allLogos.slice(logosPerInitialRow * 2, logosPerInitialRow * 3)
    const row4 = allLogos.slice(logosPerInitialRow * 3, logosPerInitialRow * 4)
    const row5 = allLogos.slice(logosPerInitialRow * 4, allLogos.length) // Sử dụng các logo còn lại cho hàng cuối cùng

    return (
        <div className={"bg-logo-icon relative"}>
            <div className="absolute inset-0 bg-black/60 backdrop-filter backdrop-blur-lg"></div>
            <motion.div
                className={"py-12 text-white mx-auto container relative"}
                initial="hidden"
                variants={containerVariants}
                whileInView="show"
                viewport={{once: true, amount: 0.5}}
            >
                <div className="container px-4 md:px-6 text-center">
                    <div className="max-w-4xl mx-auto space-y-6">
                        <motion.p className="text-sm font-medium text-gray-400 tracking-wider uppercase"
                                  variants={itemVariants}>Job Search
                            Platform
                        </motion.p>
                        <motion.h1
                            className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none"
                            variants={itemVariants}>
                            Find Your Dream Job from 600+ Companies
                        </motion.h1>
                        <motion.p className="mx-auto max-w-[700px] text-gray-300 md:text-xl" variants={itemVariants}>
                            Explore thousands of job opportunities from leading companies worldwide. Filter by industry,
                            location, and
                            experience level to find your perfect match.
                        </motion.p>
                        <motion.div className="flex justify-center" variants={itemVariants}>
                            <Link href="#" passHref>
                                <Button
                                    variant="bordered"
                                    className="border border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white px-6 py-3 rounded-md bg-transparent"
                                >
                                    Browse 600+ Companies
                                </Button>
                            </Link>
                        </motion.div>
                    </div>
                    <div
                        className="mt-16 mask-ellipse mask-x-from-80% mask-x-to-transparent mask-y-from-85% mask-y-to-transparent overflow-hidden w-[80%] mx-auto shadow-md justify-center items-center py-10">
                        <LogoMarqueeRow logos={row1} direction="left" speed={10}/>
                        <LogoMarqueeRow logos={row2} direction="right" speed={10}/>
                        <LogoMarqueeRow logos={row3} direction="left" speed={10}/>
                        <LogoMarqueeRow logos={row4} direction="right" speed={10}/>
                        {row5.length > 0 && <LogoMarqueeRow logos={row5} direction="left" speed={10}/>}
                    </div>
                </div>
            </motion.div>
        </div>

    )
}

export default SectionLogo