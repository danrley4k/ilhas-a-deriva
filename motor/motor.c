// Motor: roda o código JavaScript do jogo dentro do aplicativo (QuickJS). Extensão do Godot feita direto em C, sem biblioteca no meio
// roda(codigo) e chama(funcao, texto) devolvem texto; pega(i) devolve os números que o JS deixou em SAI[i] (Float32Array). Um erro volta como texto que começa com \x01
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include "gdextension_interface.h"
#include "quickjs/quickjs.h"
#if defined(_WIN32)
#define SAIDA __declspec(dllexport)
#else
#define SAIDA __attribute__((visibility("default")))
#endif
typedef struct { uint64_t o[1]; } Nome; typedef struct { uint64_t o[1]; } Texto; typedef struct { uint64_t o[2]; } Lista;
static GDExtensionClassLibraryPtr lib;
static GDExtensionInterfaceStringNameNewWithLatin1Chars nome_novo; static GDExtensionInterfaceStringNewWithUtf8CharsAndLen texto_novo; static GDExtensionInterfaceStringNewWithLatin1Chars texto_l1; static GDExtensionInterfaceStringToUtf8Chars texto_utf8;
static GDExtensionInterfaceClassdbConstructObject2 faz_obj; static GDExtensionInterfaceObjectSetInstance poe_inst; static GDExtensionInterfaceClassdbRegisterExtensionClass4 reg_classe; static GDExtensionInterfaceClassdbRegisterExtensionClassMethod reg_met; static GDExtensionInterfaceClassdbUnregisterExtensionClass tira_classe;
static GDExtensionInterfacePackedFloat32ArrayOperatorIndex f32_em; static GDExtensionInterfaceMemAlloc aloca; static GDExtensionInterfaceMemFree libera;
static GDExtensionVariantFromTypeConstructorFunc v_texto, v_lista; static GDExtensionTypeFromVariantConstructorFunc de_texto, de_int; static GDExtensionPtrDestructor fim_texto, fim_nome, fim_lista; static GDExtensionPtrConstructor lista_nova; static GDExtensionPtrBuiltInMethod lista_tam;
static Nome N_classe, N_pai;
typedef struct { GDExtensionObjectPtr obj; JSRuntime *rt; JSContext *cx; volatile int para; } Motor;

static int interrompe(JSRuntime *rt, void *p) { return ((Motor *)p)->para; }
static void prepara(Motor *m) {
	if (m->rt) { JS_UpdateStackTop(m->rt); return; }
	m->rt = JS_NewRuntime(); JS_SetMaxStackSize(m->rt, 400 * 1024); JS_SetMemoryLimit(m->rt, (size_t)700 << 20); JS_SetGCThreshold(m->rt, (size_t)32 << 20); JS_SetInterruptHandler(m->rt, interrompe, m); m->cx = JS_NewContext(m->rt);
}
static char *lido(const Texto *t) { GDExtensionInt n = texto_utf8((GDExtensionConstStringPtr)t, NULL, 0); char *b = malloc((size_t)n + 1); texto_utf8((GDExtensionConstStringPtr)t, b, n); b[n] = 0; return b; }
static void volta(Motor *m, JSValue v, Texto *r) {
	JSContext *c = m->cx;
	if (JS_IsException(v)) {
		JSValue e = JS_GetException(c), p = JS_GetPropertyStr(c, e, "stack"); const char *a = JS_ToCString(c, e), *b = JS_IsUndefined(p) ? NULL : JS_ToCString(c, p); size_t n = (a ? strlen(a) : 0) + (b ? strlen(b) : 0) + 8; char *s = malloc(n); snprintf(s, n, "\x01%s\n%s", a ? a : "erro", b ? b : "");
		texto_novo(r, s, (GDExtensionInt)strlen(s)); free(s); if (a) JS_FreeCString(c, a); if (b) JS_FreeCString(c, b); JS_FreeValue(c, p); JS_FreeValue(c, e); return;
	}
	if (JS_IsUndefined(v) || JS_IsNull(v)) texto_novo(r, "", 0); else { size_t n; const char *s = JS_ToCStringLen(c, &n, v); texto_novo(r, s ? s : "", s ? (GDExtensionInt)n : 0); if (s) JS_FreeCString(c, s); }
	JS_FreeValue(c, v);
}
static void m_roda(Motor *m, const Texto *cod, Texto *r) { prepara(m); char *s = lido(cod); volta(m, JS_Eval(m->cx, s, strlen(s), "jogo", JS_EVAL_TYPE_GLOBAL), r); free(s); }
static void m_chama(Motor *m, const Texto *f, const Texto *a, Texto *r) {
	prepara(m); JSContext *c = m->cx; char *n = lido(f), *t = lido(a); JSValue g = JS_GetGlobalObject(c), fn = JS_GetPropertyStr(c, g, n), x = JS_NewStringLen(c, t, strlen(t));
	volta(m, JS_Call(c, fn, g, 1, (JSValueConst *)&x), r); JS_FreeValue(c, x); JS_FreeValue(c, fn); JS_FreeValue(c, g); free(n); free(t);
}
// r: lista vazia, já pronta
static void m_pega(Motor *m, int64_t i, Lista *r) {
	prepara(m); JSContext *c = m->cx; JSValue g = JS_GetGlobalObject(c), l = JS_GetPropertyStr(c, g, "SAI"), v = JS_IsObject(l) ? JS_GetPropertyUint32(c, l, (uint32_t)i) : JS_UNDEFINED;
	if (JS_IsObject(v)) { size_t de = 0, by = 0, el = 0, tam = 0; JSValue b = JS_GetTypedArrayBuffer(c, v, &de, &by, &el); if (JS_IsException(b)) JS_FreeValue(c, JS_GetException(c)); else { uint8_t *p = JS_GetArrayBuffer(c, &tam, b); if (p && el == 4 && de + by <= tam && by) { int64_t n = (int64_t)(by / 4), z; GDExtensionConstTypePtr ar[1] = { &n }; lista_tam(r, ar, &z, 1); memcpy(f32_em(r, 0), p + de, by); } JS_FreeValue(c, b); } }
	JS_FreeValue(c, v); JS_FreeValue(c, l); JS_FreeValue(c, g);
}
enum { RODA, CHAMA, PEGA, PARA };
static void p_met(void *ud, GDExtensionClassInstancePtr o, const GDExtensionConstTypePtr *a, GDExtensionTypePtr r) {
	Motor *m = o; switch ((int)(intptr_t)ud) { case RODA: m_roda(m, a[0], r); break; case CHAMA: m_chama(m, a[0], a[1], r); break; case PEGA: m_pega(m, *(const int64_t *)a[0], r); break; case PARA: m->para = 1; break; }
}
static void v_met(void *ud, GDExtensionClassInstancePtr o, const GDExtensionConstVariantPtr *a, GDExtensionInt n, GDExtensionVariantPtr r, GDExtensionCallError *e) {
	int q = (int)(intptr_t)ud, pede = q == CHAMA ? 2 : q == PARA ? 0 : 1; e->error = GDEXTENSION_CALL_OK; if (n < pede) { e->error = GDEXTENSION_CALL_ERROR_TOO_FEW_ARGUMENTS; e->argument = (int32_t)n; e->expected = pede; return; } if (n > pede) { e->error = GDEXTENSION_CALL_ERROR_TOO_MANY_ARGUMENTS; e->argument = (int32_t)n; e->expected = pede; return; }
	Motor *m = o; Texto s[2], t; Lista l; int64_t i;
	if (q == PEGA) { de_int(&i, (GDExtensionVariantPtr)a[0]); lista_nova(&l, NULL); m_pega(m, i, &l); v_lista(r, &l); fim_lista(&l); return; } if (q == PARA) { m->para = 1; return; }
	for (int k = 0; k < pede; k++) de_texto(&s[k], (GDExtensionVariantPtr)a[k]); if (q == RODA) m_roda(m, &s[0], &t); else m_chama(m, &s[0], &s[1], &t); v_texto(r, &t); fim_texto(&t); for (int k = 0; k < pede; k++) fim_texto(&s[k]);
}
static GDExtensionObjectPtr cria(void *ud, GDExtensionBool avisa) { GDExtensionObjectPtr o = faz_obj(&N_pai); Motor *m = calloc(1, sizeof(Motor)); m->obj = o; poe_inst(o, &N_classe, m); return o; }
static void solta(void *ud, GDExtensionClassInstancePtr p) { Motor *m = p; if (!m) return; if (m->cx) { JS_UpdateStackTop(m->rt); JS_FreeContext(m->cx); } if (m->rt) JS_FreeRuntime(m->rt); free(m); }
static void met(const char *nome, int q, int na, GDExtensionVariantType ta, GDExtensionVariantType tr) {
	Nome n, vz, an[2]; Texto ht; nome_novo(&n, nome, 0); nome_novo(&vz, "", 0); nome_novo(&an[0], "a", 0); nome_novo(&an[1], "b", 0); texto_l1(&ht, "");
	GDExtensionPropertyInfo ar[2], re = { tr, &vz, &vz, 0, &ht, 6 }; GDExtensionClassMethodArgumentMetadata mt[2] = { 0, 0 }; for (int i = 0; i < 2; i++) { GDExtensionPropertyInfo x = { ta, &an[i], &vz, 0, &ht, 6 }; ar[i] = x; }
	GDExtensionClassMethodInfo mi = { &n, (void *)(intptr_t)q, v_met, p_met, GDEXTENSION_METHOD_FLAGS_DEFAULT, tr != GDEXTENSION_VARIANT_TYPE_NIL, &re, 0, (uint32_t)na, ar, mt, 0, NULL }; reg_met(lib, &N_classe, &mi);
	fim_nome(&n); fim_nome(&vz); fim_nome(&an[0]); fim_nome(&an[1]); fim_texto(&ht);
}
static void comeca(void *ud, GDExtensionInitializationLevel nivel) {
	if (nivel != GDEXTENSION_INITIALIZATION_SCENE) return; nome_novo(&N_classe, "Motor", 0); nome_novo(&N_pai, "Object", 0);
	GDExtensionClassCreationInfo4 c; memset(&c, 0, sizeof c); c.is_exposed = 1; c.create_instance_func = cria; c.free_instance_func = solta; reg_classe(lib, &N_classe, &N_pai, &c);
	met("roda", RODA, 1, GDEXTENSION_VARIANT_TYPE_STRING, GDEXTENSION_VARIANT_TYPE_STRING); met("chama", CHAMA, 2, GDEXTENSION_VARIANT_TYPE_STRING, GDEXTENSION_VARIANT_TYPE_STRING); met("pega", PEGA, 1, GDEXTENSION_VARIANT_TYPE_INT, GDEXTENSION_VARIANT_TYPE_PACKED_FLOAT32_ARRAY); met("para", PARA, 0, GDEXTENSION_VARIANT_TYPE_NIL, GDEXTENSION_VARIANT_TYPE_NIL);
}
static void acaba(void *ud, GDExtensionInitializationLevel nivel) { if (nivel != GDEXTENSION_INITIALIZATION_SCENE) return; tira_classe(lib, &N_classe); fim_nome(&N_classe); fim_nome(&N_pai); }
SAIDA GDExtensionBool motor_comeca(GDExtensionInterfaceGetProcAddress g, GDExtensionClassLibraryPtr l, GDExtensionInitialization *i) {
	lib = l;
#define P(v, n) *(void **)&v = (void *)g(n); if (!v) return 0;
	P(nome_novo, "string_name_new_with_latin1_chars") P(texto_novo, "string_new_with_utf8_chars_and_len") P(texto_l1, "string_new_with_latin1_chars") P(texto_utf8, "string_to_utf8_chars") P(faz_obj, "classdb_construct_object2") P(poe_inst, "object_set_instance") P(reg_classe, "classdb_register_extension_class4") P(reg_met, "classdb_register_extension_class_method") P(tira_classe, "classdb_unregister_extension_class") P(f32_em, "packed_float32_array_operator_index") P(aloca, "mem_alloc") P(libera, "mem_free")
	GDExtensionInterfaceGetVariantFromTypeConstructor de; GDExtensionInterfaceGetVariantToTypeConstructor pa; GDExtensionInterfaceVariantGetPtrDestructor fi; GDExtensionInterfaceVariantGetPtrConstructor co; GDExtensionInterfaceVariantGetPtrBuiltinMethod me; P(de, "get_variant_from_type_constructor") P(pa, "get_variant_to_type_constructor") P(fi, "variant_get_ptr_destructor") P(co, "variant_get_ptr_constructor") P(me, "variant_get_ptr_builtin_method")
	v_texto = de(GDEXTENSION_VARIANT_TYPE_STRING); v_lista = de(GDEXTENSION_VARIANT_TYPE_PACKED_FLOAT32_ARRAY); de_texto = pa(GDEXTENSION_VARIANT_TYPE_STRING); de_int = pa(GDEXTENSION_VARIANT_TYPE_INT); fim_texto = fi(GDEXTENSION_VARIANT_TYPE_STRING); fim_nome = fi(GDEXTENSION_VARIANT_TYPE_STRING_NAME); fim_lista = fi(GDEXTENSION_VARIANT_TYPE_PACKED_FLOAT32_ARRAY); lista_nova = co(GDEXTENSION_VARIANT_TYPE_PACKED_FLOAT32_ARRAY, 0);
	Nome n; nome_novo(&n, "resize", 0); lista_tam = me(GDEXTENSION_VARIANT_TYPE_PACKED_FLOAT32_ARRAY, &n, 848867239); fim_nome(&n); if (!lista_tam) return 0;
	i->minimum_initialization_level = GDEXTENSION_INITIALIZATION_SCENE; i->initialize = comeca; i->deinitialize = acaba; return 1;
}
