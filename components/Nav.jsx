import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { MoveUpRight } from 'lucide-react';
import styles from '@/styles/nav.module.css';

export default function Nav() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileMenuHeight, setMobileMenuHeight] = useState(200);
    const navRef = useRef(null);

    // Handle the window resize
    useEffect(() => {
        function handleResize() {
            if (window.innerWidth > 600) {
                setMenuOpen(false); // Hide the mobile menu
            }

            setMobileMenuHeight(window.innerHeight); // Update the height
        }

        window.addEventListener('resize', handleResize);
        handleResize();

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const nav = navRef.current;

        if (!nav) {
            return;
        }

        function clearGlow() {
            nav.style.setProperty('--pointer-glow', '0');
        }

        function handlePointerMove(event) {
            const bounds = nav.getBoundingClientRect();
            const horizontalDistance = Math.max(bounds.left - event.clientX, 0, event.clientX - bounds.right);
            const verticalDistance = Math.max(bounds.top - event.clientY, 0, event.clientY - bounds.bottom);
            const isInsideNav = (horizontalDistance === 0 && verticalDistance === 0);
            const distanceFromBorder = isInsideNav ? Math.min(
                    event.clientX - bounds.left,
                    bounds.right - event.clientX,
                    event.clientY - bounds.top,
                    bounds.bottom - event.clientY
                ) : Math.hypot(horizontalDistance, verticalDistance);
            const pointerX = Math.min(100, Math.max(0, ((event.clientX - bounds.left) / bounds.width) * 100));
            const pointerY = Math.min(100, Math.max(0, ((event.clientY - bounds.top) / bounds.height) * 100));
            const glowIntensity = Math.max(0, 0.65 * (1 - distanceFromBorder / 100));

            nav.style.setProperty('--pointer-x', `${pointerX}%`);
            nav.style.setProperty('--pointer-y', `${pointerY}%`);
            nav.style.setProperty('--pointer-glow', `${glowIntensity}`);
        }

        function handlePointerOut(event) {
            if (event.relatedTarget === null) {
                clearGlow();
            }
        }

        window.addEventListener('pointermove', handlePointerMove);
        window.addEventListener('pointerout', handlePointerOut);
        window.addEventListener('blur', clearGlow);

        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerout', handlePointerOut);
            window.removeEventListener('blur', clearGlow);
        };
    }, []);

    return (
        <>
            <nav ref={navRef} className={styles.nav} aria-label='Primary navigation'>
                <div className={styles.brandWrap}>
                    <Link href='/' className={styles.logoLink} aria-label='Homepage'>
                        <img className={styles.logo} src='/GRLabs.webp' alt='Gianluca Rainis Labs Logo' aria-hidden='true' />
                    </Link>
                    <Link href='/' className={styles.brand} aria-label='Homepage'>
                        <p>Gianluca Rainis</p>
                        <p className={styles.projectsP}>Labs</p>
                    </Link>
                </div>

                <div className={styles.links}>
                    <div className={styles.computerLinks}>
                        <Link href='/projects' aria-label='All Projects'>
                            All Projects
                        </Link>
                        <Link href='/docs' aria-label='Docs'>
                            Docs
                        </Link>
                        <Link href='/contacts' aria-label='Contacts'>
                            Contacts
                        </Link>
                        <a href='https://github.com/gianluca-rainis' target='_blank' rel='noopener noreferrer' className={styles.externalLink}>
                            GitHub <MoveUpRight className={styles.arrowIcon} />
                        </a>
                        <a href='https://gianlucarainis.com' target='_blank' rel='noopener noreferrer' className={styles.externalLink}>
                            About Me <MoveUpRight className={styles.arrowIcon} />
                        </a>
                    </div>
                    <div className={styles.mobileLinks}>
                        <button type='button' className={styles.menuButton} onClick={() => setMenuOpen(!menuOpen)} aria-label='Open menu' aria-expanded={menuOpen}>
                            <svg className={styles.menuImage} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M4 5h16"></path>
                                <path d="M4 12h16"></path>
                                <path d="M4 19h16"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </nav>

            <nav className={`${styles.mobileMenu} ${menuOpen?styles.open:""}`} style={{'height': mobileMenuHeight}} aria-label='Mobile navigation' aria-hidden={!menuOpen}>
                <button type='button' className={styles.menuButton} onClick={() => setMenuOpen(false)} aria-label='Close menu'>
                    <svg className={styles.closeMenuImage} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 6 6 18"></path>
                        <path d="m6 6 12 12"></path>
                    </svg>
                </button>
                <Link href='/projects' aria-label='All Projects'>
                    All Projects
                </Link>
                <Link href='/docs' aria-label='Docs'>
                    Docs
                </Link>
                <Link href='/contacts' aria-label='Contacts'>
                    Contacts
                </Link>
                <a href='https://github.com/gianluca-rainis' target='_blank' rel='noopener noreferrer' className={styles.externalLink}>
                    GitHub <MoveUpRight className={styles.arrowIcon} />
                </a>
                <a href='https://gianlucarainis.com' target='_blank' rel='noopener noreferrer' className={styles.externalLink}>
                    About Me <MoveUpRight className={styles.arrowIcon} />
                </a>
            </nav>
        </>
    );
}
